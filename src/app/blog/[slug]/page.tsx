import { notFound } from 'next/navigation'
import Image from 'next/image'
import { getBlogPost } from '@/lib/mdx'
import { getRelatedPosts } from '@/lib/mdx'
import { BlogCard } from '@/components/BlogCard'
import { ShareButtons } from '@/components/ShareButtons'
import { TableOfContents } from '@/components/TableOfContents'
import { MDXContent } from '@/components/MDXContent'
import { AuthorImage } from '@/components/AuthorImage'

interface BlogPostPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  // This would be implemented to generate static paths for all blog posts
  // For now, we'll return an empty array and rely on ISR
  return []
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = getBlogPost(slug)
  
  if (!post) {
    notFound()
  }

  const relatedPosts = getRelatedPosts(post, 3)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-6">
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
              {post.category}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {post.title}
          </h1>
          
          <p className="text-xl text-gray-600 mb-8">
            {post.excerpt}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <AuthorImage
                  src={post.author.image}
                  alt={post.author.name}
                  size={40}
                />
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-900">{post.author.name}</p>
                  <p className="text-sm text-gray-500">{post.author.email}</p>
                </div>
              </div>
            </div>
            
            <div className="text-sm text-gray-500">
              <time dateTime={post.publishedAt}>
                {new Date(post.publishedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
              <span className="mx-2">•</span>
              <span>{post.readingTime} min read</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-8 gap-12">
          {/* Main Content */}
          <div className="md:col-span-5">
            {/* Featured Image */}
            {post.featuredImage && (
              <div className="mb-8">
                <Image
                  src={post.featuredImage}
                  alt={post.title}
                  width={800}
                  height={400}
                  className="w-full h-64 md:h-96 object-cover rounded-lg"
                  priority
                />
              </div>
            )}
            
            {/* Article Content */}
            <article className="max-w-none">
              <MDXContent content={post.content} slug={post.slug} />
            </article>
            
            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <a
                      key={tag}
                      href={`/blog?tag=${encodeURIComponent(tag)}`}
                      className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition-colors"
                    >
                      #{tag}
                    </a>
                  ))}
                </div>
              </div>
            )}
            
            {/* Share Buttons */}
            <ShareButtons post={post} />
          </div>
          
          {/* Sidebar */}
          <div className="md:col-span-3">
            <div className="sticky top-8">
              <TableOfContents content={post.content} />
            </div>
          </div>
        </div>
        
        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="mt-16 pt-16 border-t border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <BlogCard key={relatedPost.id} post={relatedPost} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
