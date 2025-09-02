import Link from 'next/link'
import { Folder } from 'lucide-react'
import { Category } from '@/types'

interface CategoryCardProps {
  category: Category
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="block bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
          <Folder className="w-6 h-6 text-blue-600" />
        </div>
        <span className="text-2xl font-bold text-gray-900">{category.postCount}</span>
      </div>
      
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        {category.name}
      </h3>
      
      <p className="text-gray-600 text-sm">
        {category.description}
      </p>
    </Link>
  )
}
