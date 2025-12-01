import { useParams, Link } from 'react-router-dom'
import { mockArticles } from '../data/mockArticles'

const ArticleDetail = () => {
  const { id } = useParams<{ id: string }>()
  const article = mockArticles.find((a) => a.id === id)

  if (!article) {
    return (
      <div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-3xl font-display font-bold text-neutral-900 dark:text-white mb-4">
            Article Not Found
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mb-8">The article you're looking for doesn't exist.</p>
          <Link
            to="/"
            className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  // Split content into paragraphs
  const paragraphs = article.content.split('\n\n').filter((p) => p.trim())

  return (
    <div>
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Image */}
        <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden mb-8">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>

        {/* Article Header */}
        <header className="mb-8">
          <Link
            to={`/category/${article.category}`}
            className="inline-block px-4 py-2 text-sm font-semibold bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full mb-4 hover:bg-primary-200 dark:hover:bg-primary-800 transition-colors"
          >
            {article.category.toUpperCase()}
          </Link>
          
          <h1 className="text-4xl md:text-5xl font-display font-bold text-neutral-900 dark:text-white mb-6 leading-tight">
            {article.title}
          </h1>
          
          <p className="text-xl text-neutral-600 dark:text-neutral-300 mb-6 leading-relaxed">
            {article.excerpt}
          </p>

          {/* Author and Meta Info */}
          <div className="flex items-center space-x-4 pb-6 border-b border-neutral-200 dark:border-neutral-800">
            {article.author.avatar && (
              <img
                src={article.author.avatar}
                alt={article.author.name}
                className="w-12 h-12 rounded-full"
              />
            )}
            <div>
              <p className="font-semibold text-neutral-900 dark:text-white">{article.author.name}</p>
              <div className="flex items-center space-x-3 text-sm text-neutral-500 dark:text-neutral-400">
                <span>{formatDate(article.publishedAt)}</span>
                <span>•</span>
                <span>{article.readTime} min read</span>
              </div>
            </div>
          </div>
        </header>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none">
          {paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-neutral-700 dark:text-neutral-300 leading-relaxed mb-6 text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Back to Home */}
        <div className="mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-800">
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Articles</span>
          </Link>
        </div>
      </article>
    </div>
  )
}

export default ArticleDetail

