# PragetX Task

A modern Next.js project showcasing interactive UI components with animations and dark mode support.

## 🚀 Features

- **Task 1 - Hover Slider**: Interactive image gallery with hover effects, dynamic width calculations, and smooth animations
- **Task 2 - Orchestration Diagram**: Complex animated diagram showing integration paths with sequential animations and state management
- **Dark Mode Support**: Toggle between light and dark themes with localStorage persistence
- **Tailwind CSS**: Utility-first styling with custom animations
- **TypeScript**: Full type safety throughout the project
- **Next.js 16**: Modern React framework with App Router
- **Responsive Design**: Mobile-friendly layout with adaptive components

## Prerequisites

- Node.js 18 or higher
- npm, yarn, pnpm, or bun package manager

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## 📁 Project Structure

```
pragetx-task/
├── app/
│   ├── layout.tsx              # Root layout with navigation
│   ├── page.tsx                # Task 1 - Hover Slider
│   ├── globals.css             # Global styles and animations
│   └── task2/
│       └── page.tsx            # Task 2 - Orchestration Diagram
├── public/                     # Static assets (SVG images)
├── package.json                # Project dependencies
├── tsconfig.json               # TypeScript configuration
├── next.config.ts              # Next.js configuration
└── tailwind.config.*           # Tailwind CSS configuration
```

## 🎨 Key Components

### Task 1 - Hover Slider
- Dynamic image gallery with 6 interactive images
- Hover-based width expansion with smooth transitions
- Auto-rotating stage indicator (Design → Develop → Test)
- Dark/Light mode toggle with localStorage persistence
- Custom CSS animations for enhanced user experience

### Task 2 - Orchestration Diagram
- Sequential flip animations for integration icons
- Dynamic tray items displaying active integrations
- Multiple tray sets with different configurations
- Payment Service Provider (PSP) integration animations
- Dashed connection lines between elements
- Gradient background with grid pattern overlay

## 🛠️ Build & Deploy

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Lint Code

```bash
npm run lint
```

## 🎬 Animations

Custom CSS animations defined in `app/globals.css`:

- `animate-flip`: 3D flip rotation effect
- `animate-in/animate-out`: Pulse scale animations
- `animate-drawLine`: Line drawing animation
- `flipY`: Y-axis rotation keyframes

## 🌓 Dark Mode

Dark mode preference is automatically saved to browser localStorage. Use the theme switcher in the top navigation to toggle between light and dark modes.

## 📚 Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial
- [Next.js GitHub Repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## 🔤 Font Optimization

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a modern font family for Vercel.

## 🚀 Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## 📝 Technologies Used

- **Framework**: Next.js 16.1.6
- **UI Library**: React 19.2.3
- **Styling**: Tailwind CSS
- **Language**: TypeScript 5
- **Linting**: ESLint 9

## 📄 License

This project is part of the PragetX Task assignment.