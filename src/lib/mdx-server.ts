import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { BlogPost, Category } from '@/types'

const contentDirectory = path.join(process.cwd(), 'src/content')
const blogDirectory = path.join(contentDirectory, 'blog')
const categoriesDirectory = path.join(contentDirectory, 'categories')

export function getBlogPosts(locale: string = 'en'): BlogPost[] {
  if (!fs.existsSync(blogDirectory)) {
    return []
  }
  
  const fileNames = fs.readdirSync(blogDirectory)
  const posts = fileNames
    .filter(fileName => fileName.endsWith('.mdx'))
    .map(fileName => {
      const slug = fileName.replace(/\.mdx$/, '')
      const fullPath = path.join(blogDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data, content } = matter(fileContents)
      
      // Filter by locale
      if (data.locale !== locale) return null
      
      return {
        id: slug,
        slug,
        title: data.title,
        excerpt: data.excerpt,
        content,
        publishedAt: data.publishedAt,
        updatedAt: data.updatedAt || data.publishedAt,
        author: data.author,
        category: data.category,
        tags: data.tags || [],
        featuredImage: data.featuredImage,
        readingTime: Math.ceil(content.split(' ').length / 200),
        locale: data.locale,
        seo: data.seo || {},
      }
    })
    .filter(Boolean) as BlogPost[]
  
  return posts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
}

export function getCategories(locale: string = 'en'): Category[] {
  if (!fs.existsSync(categoriesDirectory)) {
    return []
  }
  
  const fileNames = fs.readdirSync(categoriesDirectory)
  const categories = fileNames
    .filter(fileName => fileName.endsWith('.mdx'))
    .map(fileName => {
      const slug = fileName.replace(/\.mdx$/, '')
      const fullPath = path.join(categoriesDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data } = matter(fileContents)
      
      if (data.locale !== locale) return null
      
      const posts = getBlogPosts(locale)
      const postCount = posts.filter(post => post.category === slug).length
      
      return {
        id: slug,
        slug,
        name: data.name,
        description: data.description,
        postCount,
        locale: data.locale,
      }
    })
    .filter(Boolean) as Category[]
  
  return categories
}
