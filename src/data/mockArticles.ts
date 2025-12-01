import { Article } from '../types/article'

export const mockArticles: Article[] = [
  {
    id: '1',
    title: 'The Future of Digital Design',
    excerpt: 'Exploring how modern design principles are shaping the digital landscape and creating more intuitive user experiences.',
    content: `The digital design landscape is evolving at an unprecedented pace. As we move further into the 21st century, designers are finding new ways to blend aesthetics with functionality, creating experiences that are both beautiful and intuitive.

Design thinking has become more than just a buzzword—it's a fundamental approach to problem-solving that puts users at the center of every decision. This shift has led to more empathetic design solutions that truly understand and address user needs.

Modern design systems are enabling teams to work more efficiently while maintaining consistency across platforms. By establishing clear design tokens, typography scales, and component libraries, organizations can scale their design efforts without sacrificing quality.

The rise of AI and machine learning is also beginning to influence design workflows, offering new tools for prototyping, testing, and iteration. However, the human element remains irreplaceable—the ability to understand context, emotion, and nuance is something that technology can enhance but never fully replace.

As we look to the future, the most successful designs will be those that seamlessly integrate into users' lives, providing value without demanding attention. The best design is often invisible, working quietly in the background to make experiences feel effortless and natural.`,
    author: {
      name: 'Sarah Chen',
      avatar: 'https://i.pravatar.cc/150?img=47',
    },
    category: 'design',
    publishedAt: '2024-01-15',
    readTime: 8,
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=600&fit=crop',
    featured: true,
  },
  {
    id: '2',
    title: 'Sustainable Technology for Tomorrow',
    excerpt: 'How innovative tech solutions are helping us build a more sustainable future while maintaining efficiency and performance.',
    content: `Sustainability in technology is no longer optional—it's essential. As the world grapples with climate change and resource depletion, the tech industry is stepping up to create solutions that are both powerful and environmentally responsible.

From renewable energy systems to energy-efficient processors, technology companies are investing heavily in sustainable innovation. These efforts are not just about reducing carbon footprints; they're about creating systems that can thrive in a resource-constrained world.

The circular economy model is gaining traction in tech, with companies designing products for longevity, repairability, and recyclability. This shift represents a fundamental change in how we think about product lifecycles and consumer responsibility.

Open-source initiatives are playing a crucial role in democratizing sustainable technology, making green solutions accessible to developers and organizations of all sizes. By sharing knowledge and resources, the tech community is accelerating the transition to sustainable practices.

The future of technology must balance innovation with responsibility. As we develop new capabilities, we must also consider their long-term impact on our planet and society.`,
    author: {
      name: 'Marcus Johnson',
      avatar: 'https://i.pravatar.cc/150?img=12',
    },
    category: 'technology',
    publishedAt: '2024-01-12',
    readTime: 6,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=600&fit=crop',
    featured: true,
  },
  {
    id: '3',
    title: 'Urban Culture and Modern Living',
    excerpt: 'A deep dive into how urban environments shape our culture, creativity, and daily experiences in the modern world.',
    content: `Urban culture represents the vibrant, dynamic pulse of modern society. Cities have always been centers of innovation, creativity, and cultural exchange, but in today's interconnected world, their influence extends far beyond their physical boundaries.

The way we live, work, and interact in urban spaces is constantly evolving. From co-working spaces that blend work and community to public art installations that transform neighborhoods, cities are becoming more intentional about creating spaces that foster connection and creativity.

Food culture in urban environments has exploded, with diverse culinary scenes that reflect the multicultural nature of modern cities. These food cultures don't just feed us—they tell stories, preserve traditions, and create new forms of cultural expression.

The digital and physical worlds are merging in urban spaces, creating hybrid experiences that blend online and offline interactions. This convergence is reshaping everything from retail to entertainment to social connection.

As cities continue to grow and evolve, the challenge is to maintain their vibrancy while ensuring they remain accessible, sustainable, and livable for all residents. The future of urban culture depends on our ability to balance growth with community, innovation with tradition, and progress with preservation.`,
    author: {
      name: 'Elena Rodriguez',
      avatar: 'https://i.pravatar.cc/150?img=33',
    },
    category: 'culture',
    publishedAt: '2024-01-10',
    readTime: 7,
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&h=600&fit=crop',
    featured: false,
  },
  {
    id: '4',
    title: 'Minimalist Living in a Complex World',
    excerpt: 'Discover how embracing minimalism can lead to greater clarity, purpose, and satisfaction in our daily lives.',
    content: `Minimalism isn't about deprivation—it's about intentionality. In a world filled with constant stimulation and endless choices, minimalism offers a path to clarity and focus by helping us identify what truly matters.

The minimalist lifestyle extends far beyond decluttering physical spaces. It's about simplifying our schedules, our relationships, our consumption habits, and our mental landscapes. By removing the unnecessary, we create space for what brings us joy and fulfillment.

This philosophy challenges the consumerist narrative that more is always better. Instead, it asks us to consider: does this add value to my life? Does this align with my values and goals? Does this serve a purpose beyond momentary satisfaction?

Minimalism looks different for everyone. For some, it might mean a capsule wardrobe and a tiny home. For others, it could be about digital minimalism—reducing screen time and online noise. The key is finding the balance that works for your unique circumstances and goals.

The benefits of minimalism are profound: reduced stress, increased focus, greater financial freedom, and a deeper sense of purpose. By choosing less, we often find we have more—more time, more energy, more clarity, and more joy.`,
    author: {
      name: 'David Kim',
      avatar: 'https://i.pravatar.cc/150?img=45',
    },
    category: 'lifestyle',
    publishedAt: '2024-01-08',
    readTime: 5,
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&h=600&fit=crop',
    featured: false,
  },
  {
    id: '5',
    title: 'Hidden Gems: Off the Beaten Path',
    excerpt: 'Exploring lesser-known destinations that offer authentic experiences and unforgettable memories for the curious traveler.',
    content: `Travel is about more than checking destinations off a list—it's about discovery, connection, and transformation. While popular tourist destinations have their appeal, there's something special about finding places that haven't been overrun by crowds.

Hidden gems offer authentic experiences that allow travelers to connect more deeply with local culture, history, and people. These destinations often require more effort to reach, but the rewards are immeasurable: genuine interactions, unique perspectives, and memories that last a lifetime.

From small coastal towns with rich maritime history to mountain villages preserving ancient traditions, these lesser-known places tell stories that mainstream tourism often overlooks. They remind us that every corner of the world has something valuable to offer.

Sustainable travel to these destinations is crucial. As we discover these hidden gems, we must be mindful of our impact, supporting local economies while preserving the very authenticity that makes these places special.

The best travel experiences often come from saying yes to the unexpected, from following local recommendations, and from being open to plans changing. Sometimes the most memorable moments happen when we step off the well-trodden path and into the unknown.`,
    author: {
      name: 'Sophie Martin',
      avatar: 'https://i.pravatar.cc/150?img=20',
    },
    category: 'travel',
    publishedAt: '2024-01-05',
    readTime: 6,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop',
    featured: false,
  },
  {
    id: '6',
    title: 'The Art of Typography in Digital Media',
    excerpt: 'Understanding how typography choices influence readability, emotion, and user experience in digital interfaces.',
    content: `Typography is one of the most powerful tools in a designer's arsenal. The choice of typeface, size, spacing, and hierarchy can completely transform how users perceive and interact with digital content.

Good typography is invisible—it guides readers effortlessly through content without drawing attention to itself. Poor typography, on the other hand, creates friction, making it difficult for users to extract information and meaning from text.

In digital design, typography must work across multiple devices and screen sizes. Responsive typography systems use fluid scales that adapt to different viewports, ensuring optimal readability whether users are on a phone, tablet, or desktop.

The emotional impact of typography shouldn't be underestimated. A serif font might convey tradition and elegance, while a sans-serif might feel modern and approachable. Understanding these associations helps designers choose typefaces that align with their brand and message.

Accessibility is crucial in typographic design. Sufficient contrast, appropriate line lengths, and comfortable line spacing all contribute to making content readable for users with diverse needs and abilities.`,
    author: {
      name: 'Sarah Chen',
      avatar: 'https://i.pravatar.cc/150?img=47',
    },
    category: 'design',
    publishedAt: '2024-01-03',
    readTime: 4,
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=1200&h=600&fit=crop',
    featured: false,
  },
]

