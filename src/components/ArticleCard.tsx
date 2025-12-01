import { Link } from 'react-router-dom'
import { Article } from '../types/article'

interface ArticleCardProps {
  article: Article
  variant?: 'default' | 'featured'
}

const ArticleCard = ({ article, variant = 'default' }: ArticleCardProps) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  if (variant === 'featured') {
    return (
      <Link
        to={`/article/${article.id}`}
        className="group block bg-white dark:bg-neutral-800 rounded-2xl overflow-hidden shadow-sm dark:shadow-neutral-900/50 hover:shadow-lg dark:hover:shadow-neutral-900 transition-all duration-300"
      >
        <div className="relative h-96 overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <span className="inline-block px-3 py-1 text-xs font-semibold bg-primary-600 rounded-full mb-3">
              {article.category.toUpperCase()}
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-3 group-hover:text-primary-300 transition-colors">
              {article.title}
            </h2>
            <p className="text-lg text-neutral-100 mb-4 line-clamp-2">
              {article.excerpt}
            </p>
            <div className="flex items-center space-x-4 text-sm text-neutral-200">
              <span>{article.author.name}</span>
              <span>•</span>
              <span>{formatDate(article.publishedAt)}</span>
              <span>•</span>
              <span>{article.readTime} min read</span>
            </div>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link
      to={`/article/${article.id}`}
      className="group block bg-white dark:bg-neutral-800 rounded-xl overflow-hidden shadow-sm dark:shadow-neutral-900/50 hover:shadow-lg dark:hover:shadow-neutral-900 transition-all duration-300"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wide">
            {article.category}
          </span>
          <span className="text-xs text-neutral-500 dark:text-neutral-400">{article.readTime} min</span>
        </div>
        <h3 className="text-xl font-display font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="text-neutral-600 dark:text-neutral-300 text-sm mb-4 line-clamp-2">
          {article.excerpt}
        </p>
        <div className="flex items-center space-x-3">
          {article.author.avatar && (
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="w-8 h-8 rounded-full"
            />
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-neutral-900 dark:text-white truncate">
              {article.author.name}
            </p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              {formatDate(article.publishedAt)}
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default ArticleCard

