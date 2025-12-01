import { useParams } from 'react-router-dom'
import ArticleCard from '../components/ArticleCard'
import { mockArticles } from '../data/mockArticles'

const CategoryPage = () => {
  const { category } = useParams<{ category: string }>()
  
  const filteredArticles = category
    ? mockArticles.filter((article) => article.category === category)
    : mockArticles

  const featuredArticles = filteredArticles.filter((article) => article.featured)
  const regularArticles = filteredArticles.filter((article) => !article.featured)

  const categoryName = category
    ? category.charAt(0).toUpperCase() + category.slice(1)
    : 'All Articles'

  return (
    <div>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-neutral-900 dark:text-white mb-4">
            {categoryName}
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'} in this category
          </p>
        </div>

        {/* Featured Section */}
        {featuredArticles.length > 0 && (
          <section className="mb-16">
            <h2 className="text-2xl font-display font-bold text-neutral-900 dark:text-white mb-8">
              Featured
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredArticles.map((article) => (
                <ArticleCard key={article.id} article={article} variant="featured" />
              ))}
            </div>
          </section>
        )}

        {/* Regular Articles Grid */}
        {regularArticles.length > 0 && (
          <section>
            <h2 className="text-2xl font-display font-bold text-neutral-900 dark:text-white mb-8">
              All Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </section>
        )}

        {/* Empty State */}
        {filteredArticles.length === 0 && (
          <div className="text-center py-16">
            <p className="text-neutral-500 dark:text-neutral-400 text-lg mb-4">
              No articles found in this category.
            </p>
            <p className="text-neutral-400 dark:text-neutral-500">
              Check back later for new content.
            </p>
          </div>
        )}
      </main>
    </div>
  )
}

export default CategoryPage

