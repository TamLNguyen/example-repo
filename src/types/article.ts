export interface Article {
  id: string
  title: string
  excerpt: string
  content: string
  author: {
    name: string
    avatar?: string
  }
  category: string
  publishedAt: string
  readTime: number
  image: string
  featured?: boolean
}

export type Category = 'design' | 'technology' | 'culture' | 'lifestyle' | 'travel'

