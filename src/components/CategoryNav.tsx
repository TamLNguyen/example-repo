import { Link, useLocation } from 'react-router-dom'

const CategoryNav = () => {
  const location = useLocation()
  const categories = [
    { name: 'All', slug: '' },
    { name: 'Design', slug: 'design' },
    { name: 'Technology', slug: 'technology' },
    { name: 'Culture', slug: 'culture' },
    { name: 'Lifestyle', slug: 'lifestyle' },
    { name: 'Travel', slug: 'travel' },
  ]

  const isActive = (slug: string) => {
    if (slug === '') {
      return location.pathname === '/'
    }
    return location.pathname === `/category/${slug}`
  }

  return (
    <nav className="border-b border-neutral-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-1 overflow-x-auto custom-scrollbar">
          {categories.map((category) => {
            const active = isActive(category.slug)
            const path = category.slug === '' ? '/' : `/category/${category.slug}`
            
            return (
              <Link
                key={category.slug}
                to={path}
                className={`
                  px-4 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors
                  ${
                    active
                      ? 'border-primary-600 text-primary-600'
                      : 'border-transparent text-neutral-600 hover:text-neutral-900 hover:border-neutral-300'
                  }
                `}
              >
                {category.name}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

export default CategoryNav

