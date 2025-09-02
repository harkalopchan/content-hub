import { getBlogPosts, getBlogPost, getCategories } from '@/lib/mdx'

describe('MDX Utilities', () => {
  describe('getBlogPosts', () => {
    it('should return an array of blog posts', () => {
      const posts = getBlogPosts()
      expect(Array.isArray(posts)).toBe(true)
    })

    it('should return posts with required properties', () => {
      const posts = getBlogPosts()
      if (posts.length > 0) {
        const post = posts[0]
        expect(post).toHaveProperty('id')
        expect(post).toHaveProperty('title')
        expect(post).toHaveProperty('slug')
        expect(post).toHaveProperty('excerpt')
        expect(post).toHaveProperty('content')
        expect(post).toHaveProperty('publishedAt')
        expect(post).toHaveProperty('author')
        expect(post).toHaveProperty('category')
        expect(post).toHaveProperty('tags')
        expect(post).toHaveProperty('readingTime')
        expect(post).toHaveProperty('locale')
      }
    })

    it('should filter posts by locale', () => {
      const posts = getBlogPosts('en')
      posts.forEach(post => {
        expect(post.locale).toBe('en')
      })
    })
  })

  describe('getBlogPost', () => {
    it('should return a blog post by slug', () => {
      const posts = getBlogPosts()
      if (posts.length > 0) {
        const firstPost = posts[0]
        const post = getBlogPost(firstPost.slug)
        expect(post).toBeDefined()
        expect(post?.slug).toBe(firstPost.slug)
      }
    })

    it('should return null for non-existent slug', () => {
      const post = getBlogPost('non-existent-slug')
      expect(post).toBeNull()
    })
  })

  describe('getCategories', () => {
    it('should return an array of categories', () => {
      const categories = getCategories()
      expect(Array.isArray(categories)).toBe(true)
    })

    it('should return categories with required properties', () => {
      const categories = getCategories()
      if (categories.length > 0) {
        const category = categories[0]
        expect(category).toHaveProperty('id')
        expect(category).toHaveProperty('name')
        expect(category).toHaveProperty('slug')
        expect(category).toHaveProperty('description')
        expect(category).toHaveProperty('postCount')
        expect(category).toHaveProperty('locale')
      }
    })
  })
})
