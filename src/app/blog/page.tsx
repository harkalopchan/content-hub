import { getBlogPosts } from '@/lib/mdx'
import { getPostsFromCMS } from '@/lib/cms'
import { BlogCard } from '@/components/BlogCard'
import { Pagination } from '@/components/Pagination'

interface BlogPageProps {
  searchParams: Promise<{
    page?: string
    category?: string
    tag?: string
  }>
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams
  const page = parseInt(params.page || '1')
  const postsPerPage = 12
  
  // Get all posts
  const localPosts = getBlogPosts()
  const cmsPosts = await getPostsFromCMS()
  let allPosts = [...localPosts, ...cmsPosts]
  
  // Filter by category if specified
  if (params.category) {
    allPosts = allPosts.filter(post => post.category === params.category)
  }
  
  // Filter by tag if specified
  if (params.tag) {
    allPosts = allPosts.filter(post => 
      post.tags.some(tag => tag.toLowerCase() === params.tag?.toLowerCase())
    )
  }
  
  // Sort by published date
  allPosts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
  
  // Pagination
  const totalPosts = allPosts.length
  const totalPages = Math.ceil(totalPosts / postsPerPage)
  const startIndex = (page - 1) * postsPerPage
  const endIndex = startIndex + postsPerPage
  const posts = allPosts.slice(startIndex, endIndex)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Blog</h1>
          <p className="text-lg text-gray-600">
            Discover our latest articles, tutorials, and insights.
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        {(params.category || params.tag) && (
          <div className="mb-8 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm text-gray-600">Filtered by: </span>
                {params.category && (
                  <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mr-2">
                    Category: {params.category}
                  </span>
                )}
                {params.tag && (
                  <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    Tag: {params.tag}
                  </span>
                )}
              </div>
              <a
                href="/blog"
                className="text-sm text-blue-600 hover:text-blue-800"
              >
                Clear filters
              </a>
            </div>
          </div>
        )}
        
        {/* Posts Grid */}
        {posts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
            
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12">
                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  baseUrl="/blog"
                  searchParams={params}
                />
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No posts found</h3>
            <p className="text-gray-600">
              Try adjusting your filters or check back later for new content.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
