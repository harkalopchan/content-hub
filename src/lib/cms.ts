import { createClient } from '@sanity/client'
import { createClient as createContentfulClient } from 'contentful'
import { BlogPost, Category } from '@/types'

// Sanity CMS Client
export const sanityClient = createClient({
  projectId: process.env.SANITY_PROJECT_ID || '',
  dataset: process.env.SANITY_DATASET || 'production',
  apiVersion: '2023-05-03',
  useCdn: true,
  token: process.env.SANITY_TOKEN,
})

// Contentful CMS Client
export const contentfulClient = createContentfulClient({
  space: process.env.CONTENTFUL_SPACE_ID || '',
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN || '',
})

export async function getSanityPosts(locale: string = 'en'): Promise<BlogPost[]> {
  const query = `*[_type == "post" && locale == $locale] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    "content": body,
    publishedAt,
    updatedAt,
    author->{
      name,
      email,
      "image": image.asset->url
    },
    category->{
      "slug": slug.current,
      name
    },
    tags,
    "featuredImage": featuredImage.asset->url,
    locale,
    seo
  }`

  const posts = await sanityClient.fetch(query, { locale })
  
  return posts.map((post: any) => ({
    id: post._id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    content: post.content,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    author: post.author,
    category: post.category.slug,
    tags: post.tags || [],
    featuredImage: post.featuredImage,
    readingTime: Math.ceil(post.content.split(' ').length / 200),
    locale: post.locale,
    seo: post.seo || {},
  }))
}

export async function getContentfulPosts(locale: string = 'en'): Promise<BlogPost[]> {
  const response = await contentfulClient.getEntries({
    content_type: 'blogPost',
    locale: locale === 'en' ? 'en-US' : locale,
    order: ['-sys.createdAt'],
  })

  return response.items.map((item: any) => ({
    id: item.sys.id,
    slug: item.fields.slug,
    title: item.fields.title,
    excerpt: item.fields.excerpt,
    content: item.fields.content,
    publishedAt: item.sys.createdAt,
    updatedAt: item.sys.updatedAt,
    author: {
      name: item.fields.author?.fields?.name || 'Anonymous',
      email: item.fields.author?.fields?.email || '',
      image: item.fields.author?.fields?.image?.fields?.file?.url,
    },
    category: item.fields.category?.fields?.slug || 'general',
    tags: item.fields.tags || [],
    featuredImage: item.fields.featuredImage?.fields?.file?.url,
    readingTime: Math.ceil(item.fields.content.split(' ').length / 200),
    locale: locale,
    seo: {
      title: item.fields.seoTitle,
      description: item.fields.seoDescription,
      keywords: item.fields.seoKeywords,
    },
  }))
}

export async function getSanityCategories(locale: string = 'en'): Promise<Category[]> {
  const query = `*[_type == "category" && locale == $locale] {
    _id,
    name,
    "slug": slug.current,
    description,
    locale
  }`

  const categories = await sanityClient.fetch(query, { locale })
  
  return categories.map((category: any) => ({
    id: category._id,
    slug: category.slug,
    name: category.name,
    description: category.description,
    postCount: 0, // Will be calculated separately
    locale: category.locale,
  }))
}

export async function getContentfulCategories(locale: string = 'en'): Promise<Category[]> {
  const response = await contentfulClient.getEntries({
    content_type: 'category',
    locale: locale === 'en' ? 'en-US' : locale,
  })

  return response.items.map((item: any) => ({
    id: item.sys.id,
    slug: item.fields.slug,
    name: item.fields.name,
    description: item.fields.description,
    postCount: 0, // Will be calculated separately
    locale: locale,
  }))
}

// Unified CMS interface
export async function getPostsFromCMS(locale: string = 'en'): Promise<BlogPost[]> {
  const cmsType = process.env.CMS_TYPE || 'local'
  
  switch (cmsType) {
    case 'sanity':
      return getSanityPosts(locale)
    case 'contentful':
      return getContentfulPosts(locale)
    default:
      return []
  }
}

export async function getCategoriesFromCMS(locale: string = 'en'): Promise<Category[]> {
  const cmsType = process.env.CMS_TYPE || 'local'
  
  switch (cmsType) {
    case 'sanity':
      return getSanityCategories(locale)
    case 'contentful':
      return getContentfulCategories(locale)
    default:
      return []
  }
}
