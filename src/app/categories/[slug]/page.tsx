import { notFound } from 'next/navigation'
import { getCategory, getPostsByCategory } from '@/lib/mdx'
import { BlogCard } from '@/components/BlogCard'

interface CategoryPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  // This would be implemented to generate static paths for all categories
  // For now, we'll return an empty array and rely on ISR
  return []
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = getCategory(slug)
  
  if (!category) {
    notFound()
  }

  const posts = getPostsByCategory(slug)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-6">
            <a href="/categories" className="text-blue-600 hover:text-blue-800 transition-colors">
              ← Back to Categories
            </a>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {category.name}
          </h1>
          
          <p className="text-xl text-gray-600 mb-8">
            {category.description}
          </p>
          
          <div className="text-sm text-gray-500">
            {posts.length} {posts.length === 1 ? 'article' : 'articles'} in this category
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {posts.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">No Posts Found</h2>
            <p className="text-gray-600">Posts in this category will appear here once they are added.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
