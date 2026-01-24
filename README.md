# Data Narrative Studio

A modern data science portfolio website showcasing case studies and analytics projects with detailed technical narratives.

## About This Project

Data Narrative Studio is a portfolio platform designed to present data science work through in-depth case studies, demonstrating ROI, modeling strategies, engineering rigor, and decision-making trade-offs.

### Features

- **Case Study Showcase**: Detailed project presentations with technical depth
- **Interactive Navigation**: Command palette (Cmd/Ctrl+K) for quick navigation
- **Responsive Design**: Fully responsive layout optimized for all devices
- **Dark/Light Mode**: Theme switching with system preference detection
- **Smooth Animations**: Page transitions and motion design with Framer Motion
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ (npm comes bundled with Node.js) - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

### Installation

```sh
# Clone the repository
git clone https://github.com/MAqeel151214/data-narrative-studio.git

# Navigate to the project directory
cd data-narrative-studio

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## Tech Stack

This project is built with modern web technologies:

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with PostCSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Routing**: React Router v6
- **Animations**: Framer Motion
- **State Management**: TanStack Query (React Query)
- **Form Handling**: React Hook Form with Zod validation
- **Charts**: Recharts
- **Icons**: Lucide React
- **Testing**: Vitest with Testing Library

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Route pages and case study content
├── content/        # Case study data and content
├── hooks/          # Custom React hooks
├── lib/            # Utility functions and helpers
└── test/           # Test utilities and setup
```

## Deployment

This project can be deployed to any static hosting service:

- **Vercel**: Connect your GitHub repository for automatic deployments
- **Netlify**: Deploy with continuous integration from GitHub
- **GitHub Pages**: Build and deploy with GitHub Actions
- **Cloudflare Pages**: Fast global deployment

Build command: `npm run build`
Output directory: `dist`

## License

This project is private and proprietary.
