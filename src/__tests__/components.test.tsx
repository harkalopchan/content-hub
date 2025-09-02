import { render, screen } from '@testing-library/react'
import { BlogCard } from '@/components/BlogCard'
import { CategoryCard } from '@/components/CategoryCard'
import { BlogPost, Category } from '@/types'

// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, ...props }: any) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} {...props} />
  },
}))

const mockPost: BlogPost = {
  id: 'test-post',
  title: 'Test Blog Post',
  slug: 'test-blog-post',
  excerpt: 'This is a test blog post excerpt.',
  content: 'This is the full content of the test blog post.',
  publishedAt: '2024-01-15',
  updatedAt: '2024-01-15',
  author: {
    name: 'Test Author',
    email: 'test@example.com',
  },
  category: 'test',
  tags: ['test', 'blog'],
  readingTime: 2,
  locale: 'en',
  seo: {},
}

const mockCategory: Category = {
  id: 'test-category',
  name: 'Test Category',
  slug: 'test-category',
  description: 'This is a test category description.',
  postCount: 5,
  locale: 'en',
}

describe('BlogCard', () => {
  it('renders blog post information correctly', () => {
    render(<BlogCard post={mockPost} />)
    
    expect(screen.getByText('Test Blog Post')).toBeInTheDocument()
    expect(screen.getByText('This is a test blog post excerpt.')).toBeInTheDocument()
    expect(screen.getByText('Test Author')).toBeInTheDocument()
    expect(screen.getByText('test')).toBeInTheDocument()
    expect(screen.getByText('2 min read')).toBeInTheDocument()
  })

  it('renders featured image when provided', () => {
    const postWithImage = { ...mockPost, featuredImage: 'https://example.com/image.jpg' }
    render(<BlogCard post={postWithImage} />)
    
    const image = screen.getByAltText('Test Blog Post')
    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute('src', 'https://example.com/image.jpg')
  })

  it('renders link to blog post', () => {
    render(<BlogCard post={mockPost} />)
    
    const link = screen.getByRole('link', { name: /Test Blog Post/i })
    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', '/blog/test-blog-post')
  })
})

describe('CategoryCard', () => {
  it('renders category information correctly', () => {
    render(<CategoryCard category={mockCategory} />)
    
    expect(screen.getByText('Test Category')).toBeInTheDocument()
    expect(screen.getByText('This is a test category description.')).toBeInTheDocument()
    expect(screen.getByText('5')).toBeInTheDocument()
  })

  it('renders link to category page', () => {
    render(<CategoryCard category={mockCategory} />)
    
    const link = screen.getByRole('link')
    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', '/categories/test-category')
  })
})
