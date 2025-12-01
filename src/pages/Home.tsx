import ArticleCard from '../components/ArticleCard'
import { mockArticles } from '../data/mockArticles'

const Home = () => {
  // Show all articles on the home page
  const filteredArticles = mockArticles

  // Get featured articles
  const featuredArticles = filteredArticles.filter((article) => article.featured)
  const regularArticles = filteredArticles.filter((article) => !article.featured)

  return (
    <div>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Section */}
        {featuredArticles.length > 0 && (
          <section className="mb-16">
            <h2 className="text-2xl font-display font-bold text-neutral-900 dark:text-white mb-8">
              Welcome back, Tam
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
              Latest Articles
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
            <p className="text-neutral-500 dark:text-neutral-400 text-lg">No articles found in this category.</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default Home

