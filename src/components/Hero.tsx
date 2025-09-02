import Link from 'next/link'
import { ArrowRight, Search } from 'lucide-react'

export function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Welcome to{' '}
            <span className="text-blue-200">Content Hub</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
            A modern blog and CMS platform built with Next.js, featuring MDX support, 
            headless CMS integration, and advanced search capabilities.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/blog"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
            >
              Explore Blog
              <ArrowRight className="ml-2" size={20} />
            </Link>
            
            <Link
              href="/search"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
            >
              <Search className="mr-2" size={20} />
              Search Content
            </Link>
          </div>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-200 mb-2">100+</div>
              <div className="text-blue-100">Articles Published</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-200 mb-2">10+</div>
              <div className="text-blue-100">Categories</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-200 mb-2">24/7</div>
              <div className="text-blue-100">Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
