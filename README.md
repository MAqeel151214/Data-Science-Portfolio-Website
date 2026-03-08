# Data Narrative Studio

A modern, visually stunning data science portfolio website showcasing case studies and analytics projects with detailed technical narratives, advanced motion design, and interactive UI elements.

## About This Project

Data Narrative Studio is a portfolio platform designed to present data science work through in-depth case studies, demonstrating ROI, modeling strategies, engineering rigor, and decision-making trade-offs — wrapped in a premium, creative user experience.

### Features

- **Case Study Showcase**: Detailed project presentations with technical depth
- **Interactive Navigation**: Command palette (Cmd/Ctrl+K) for quick navigation
- **Responsive Design**: Fully responsive layout optimized for all devices
- **Dark/Light Mode**: Theme switching with system preference detection
- **Smooth Animations**: Page transitions and motion design with Framer Motion
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS

### Advanced UI Features

- **Particle Network Background**: Interactive canvas-based particle field with mouse-reactive connections on the hero section
- **Scroll Progress Bar**: Animated progress indicator at the top of the page that tracks scroll position
- **Text Scramble Effect**: Hero headline animates through random characters before revealing (cipher decode effect)
- **Mouse Spotlight Tracking**: Radial gradient that follows the cursor on hero and card sections
- **3D Tilt Cards**: Project cards with perspective-based tilt that responds to mouse position
- **Scroll Reveal Animations**: Content elements fade/slide in with blur transitions as they enter the viewport
- **Animated Statistics Strip**: Numbers count up with eased animation when scrolled into view
- **Tech Stack Marquee**: Infinite-scrolling ticker of technologies with edge fade effects
- **Animated Skill Bars**: Resume skills visualized with animated progress bars that fill on scroll
- **Floating Back-to-Top Button**: Spring-animated button that appears on scroll with smooth scroll-to-top
- **"Available for Work" Status Pulse**: Live status indicator with animated ping effect in the navigation
- **Animated Nav Pills**: Active navigation link highlighted with a layout-animated pill (shared layout animation)
- **Mobile Hamburger Menu**: Animated mobile navigation with smooth expand/collapse transitions
- **Scroll-Aware Nav Shadow**: Navigation bar gains subtle shadow on scroll for depth perception
- **Enhanced Footer**: Gradient background, animated social link icons with hover lift effects
- **Glitch Effect 404 Page**: Creative error page with real-time character scrambling, chromatic aberration layers, and scanline overlay
- **Interactive Contact Cards**: Social links with hover slide animation and spotlight effects
- **Operating Principles Section**: Numbered principle cards with hover-rotate micro-interactions
- **CTA Section**: Full-width call-to-action with spotlight cursor tracking
- **Gradient Orbs**: Floating, animated background gradient blobs for ambient visual depth
- **Custom Scrollbar**: Styled thin scrollbar matching the theme
- **Custom Text Selection**: Themed selection highlight colors
- **Smooth Scroll**: Native smooth scrolling behavior across the site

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
├── components/
│   ├── case-study/       # Case study detail components
│   ├── command-palette/  # Cmd+K command palette
│   ├── layout/           # TopNav, Footer
│   ├── motion/           # Animation components
│   │   ├── PageTransition.tsx    # Route transition wrapper
│   │   ├── ParticleField.tsx     # Canvas particle network
│   │   ├── ScrollProgress.tsx    # Scroll progress bar
│   │   ├── ScrollReveal.tsx      # Scroll-triggered reveal
│   │   ├── SpotlightCard.tsx     # Mouse-tracking spotlight
│   │   ├── TextScramble.tsx      # Cipher text reveal effect
│   │   └── TiltCard.tsx          # 3D perspective tilt
│   ├── theme/            # ThemeProvider, ThemeToggle
│   └── ui/               # shadcn/ui + custom components
│       ├── BackToTop.tsx         # Floating scroll-to-top
│       ├── StatsStrip.tsx        # Animated counter stats
│       ├── StatusPulse.tsx       # "Available" status badge
│       └── TechMarquee.tsx       # Infinite tech ticker
├── content/              # Case study data and content
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions and helpers
├── pages/                # Route pages and layouts
└── test/                 # Test utilities and setup
```

## Deployment

### GitHub Pages (Automated — Recommended)

This repository includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that automatically builds and deploys the site to GitHub Pages every time you push to the `main` branch.

**One-time setup:**

1. Push your code to a GitHub repository (if you haven't already).
2. In your repository, go to **Settings → Pages**.
3. Under **Source**, select **GitHub Actions**.
4. Push a commit to the `main` branch (or trigger the workflow manually via **Actions → Deploy to GitHub Pages → Run workflow**).

Your site will be live at:
```
https://<your-github-username>.github.io/<repository-name>/
```

### Other Hosting Options

| Platform | Instructions |
|---|---|
| **Vercel** | Import your GitHub repository at [vercel.com/new](https://vercel.com/new). Build command: `npm run build`, output directory: `dist`. |
| **Netlify** | Import your GitHub repository at [app.netlify.com](https://app.netlify.com). Build command: `npm run build`, publish directory: `dist`. |
| **Cloudflare Pages** | Connect your repository in the Cloudflare dashboard. Build command: `npm run build`, output directory: `dist`. |

> **Note for Vercel / Netlify / Cloudflare Pages:** No extra configuration is needed — the `VITE_BASE_URL` environment variable defaults to `/`, so routing works correctly on these platforms out of the box.

### Manual Build & Deploy

```sh
# Install dependencies
npm install

# Build for production
npm run build

# The production files are in the dist/ folder
# Upload the contents of dist/ to any static file host
```

## License

This project is private and proprietary.
