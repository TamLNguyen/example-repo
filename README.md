# Modern Magazine App

A clean and modern magazine-style web application built with React, TypeScript, and Tailwind CSS.

## Features

- 🎨 **Modern Design**: Clean, minimalist interface with beautiful typography
- 📱 **Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- 🏷️ **Categories**: Browse articles by category (Design, Technology, Culture, Lifestyle, Travel)
- 📖 **Article Detail Pages**: Full article reading experience with beautiful layouts
- ⚡ **Fast**: Built with Vite for lightning-fast development and builds
- 🎯 **Type-Safe**: Full TypeScript support for better development experience

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Header.tsx
│   ├── ArticleCard.tsx
│   └── CategoryNav.tsx
├── pages/           # Page components
│   ├── Home.tsx
│   ├── ArticleDetail.tsx
│   └── CategoryPage.tsx
├── data/            # Mock data
│   └── mockArticles.ts
├── types/           # TypeScript type definitions
│   └── article.ts
├── App.tsx          # Main app component with routing
├── main.tsx         # Entry point
└── index.css        # Global styles
```

## Design System

The app uses a custom design system built with Tailwind CSS:

- **Colors**: Primary blue palette with neutral grays
- **Typography**: Inter for body text, Playfair Display for headings
- **Spacing**: Consistent spacing scale
- **Components**: Reusable, accessible components

## Technologies Used

- **React 18**: UI library
- **TypeScript**: Type safety
- **Vite**: Build tool and dev server
- **React Router**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework

## Customization

### Adding New Articles

Edit `src/data/mockArticles.ts` to add new articles. Each article needs:
- Unique ID
- Title, excerpt, and content
- Author information
- Category
- Publication date
- Read time
- Image URL

### Styling

The design system is configured in `tailwind.config.js`. You can customize:
- Colors
- Typography
- Spacing
- Breakpoints

## License

This project is open source and available for personal and commercial use.

