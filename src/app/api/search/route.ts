import { NextRequest, NextResponse } from 'next/server'
import { getBlogPosts } from '@/lib/mdx'
import { SearchResult } from '@/types'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q') || ''
    const locale = searchParams.get('locale') || 'en'
    const limit = parseInt(searchParams.get('limit') || '10')

    if (!query.trim()) {
      return NextResponse.json({ results: [], total: 0 })
    }

    // Get posts from local MDX files
    const posts = getBlogPosts(locale)

    // Enhanced search implementation with better matching
    const results: SearchResult[] = posts
      .map(post => {
        const searchableText = `${post.title} ${post.excerpt} ${post.tags.join(' ')} ${post.category}`.toLowerCase()
        const queryLower = query.toLowerCase()
        const queryWords = queryLower.split(' ').filter(word => word.length > 0)
        
        // Check if any query word matches
        const hasMatch = queryWords.some(word => searchableText.includes(word))
        
        if (hasMatch) {
          let score = 0
          
          // Title matches get highest priority
          queryWords.forEach(word => {
            if (post.title.toLowerCase().includes(word)) {
              score += 3
            }
          })
          
          // Excerpt matches
          queryWords.forEach(word => {
            if (post.excerpt.toLowerCase().includes(word)) {
              score += 2
            }
          })
          
          // Tag matches
          queryWords.forEach(word => {
            if (post.tags.some(tag => tag.toLowerCase().includes(word))) {
              score += 1
            }
          })
          
          // Category matches
          queryWords.forEach(word => {
            if (post.category.toLowerCase().includes(word)) {
              score += 1
            }
          })
          
          return {
            id: post.id,
            title: post.title,
            excerpt: post.excerpt,
            slug: post.slug,
            category: post.category,
            publishedAt: post.publishedAt,
            score,
          }
        }
        return null
      })
      .filter((result): result is SearchResult => result !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)

    return NextResponse.json({
      results,
      total: results.length,
      query,
    })
  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json(
      { error: 'Search failed' },
      { status: 500 }
    )
  }
}
