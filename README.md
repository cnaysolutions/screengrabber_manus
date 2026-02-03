# ScreenGrabber Website

A modern, interactive showcase website for the ScreenGrabber Chrome extension.

## Features

- 🎨 Beautiful soft orange/peach design theme
- 📱 Fully responsive layout
- ✨ Smooth animations and transitions
- 🖼️ AI-generated hero images
- 📖 Complete installation guide
- 🎯 Interactive feature demonstrations

## Tech Stack

- **Framework**: React + TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Fonts**: Fredoka (headings) + Nunito (body)
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Deployment

### Deploy to Vercel

1. Push this repository to GitHub
2. Import the project in Vercel
3. Vercel will auto-detect the configuration
4. Deploy!

### Deploy to Netlify

1. Push this repository to GitHub
2. Import the project in Netlify
3. Build command: `pnpm build`
4. Publish directory: `dist`
5. Deploy!

## Project Structure

```
screengrabber-website/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx          # Main landing page
│   │   │   └── Install.tsx       # Installation guide
│   │   ├── App.tsx
│   │   ├── index.css             # Global styles + animations
│   │   └── main.tsx
│   └── index.html
├── ideas.md                       # Design philosophy
└── README.md
```

## Design Philosophy

This website follows the **Digital Modernism with Soft Tech Aesthetic** design approach:

- **Color**: Soft orange/peach (hsl(25, 95%, 65%)) for warmth and approachability
- **Layout**: Asymmetric grids with diagonal transitions
- **Typography**: Fredoka for headings, Nunito for body text
- **Animation**: Smooth, natural easing with scroll-triggered reveals
- **Interaction**: Hover states with depth and elevation changes

## Customization

### Update Extension Download Link

Edit the download links in:
- `client/src/pages/Home.tsx` (line ~280)
- `client/src/pages/Install.tsx` (line ~200)

Replace `https://github.com/yourusername/screengrabber-extension/releases/latest` with your actual GitHub releases URL.

### Change Colors

The primary orange color is defined using Tailwind's color system:
- `orange-500`: Primary buttons and accents
- `orange-600`: Hover states
- `orange-50`: Light backgrounds

To change the theme color, update these classes throughout the components.

## License

MIT

## Credits

Built with ❤️ for the ScreenGrabber community
