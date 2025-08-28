# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15 application for **FastingPro**, a Russian-language fasting app landing page. The project uses modern React patterns with TypeScript, Tailwind CSS v4, and Framer Motion for animations.

## Development Commands

- **Start development server**: `npm run dev` (serves on http://localhost:3000)
- **Build production**: `npm run build`
- **Start production server**: `npm run start`
- **Lint code**: `npm run lint`

Note: The current environment has issues running Next.js dev server due to Bus errors. Use `python3 -m http.server 3000` as a fallback for static serving.

## Architecture

### App Router Structure
- Uses Next.js App Router with TypeScript
- Layout is defined in `src/app/layout.tsx` with global fonts configuration
- Main pages: Home (`/`), About (`/about`), Features (`/features`), Pricing (`/pricing`), Contact (`/contact`)
- Each page has its own layout file for nested layouts

### Font System
The project uses Google Fonts with custom CSS variables:
- **Poppins**: Primary sans-serif (`--font-poppins`)
- **Playfair Display**: Elegant serif for headings (`--font-playfair`) 
- **Inter**: Fallback sans-serif (`--font-inter`)
- **JetBrains Mono**: Monospace font (`--font-mono`)

CSS utility classes available:
- `.font-display` - For headings (Playfair Display)
- `.font-body` - For body text (Poppins)
- `.font-code` - For code/technical content (JetBrains Mono)

### Component Architecture
- **Client Components**: All components use `'use client'` directive for interactivity
- **Shared Components**: Located in `src/components/`
  - `Header.tsx`: Navigation with mobile menu, sticky header with backdrop blur
  - `Footer.tsx`: Site footer
- **Animations**: Framer Motion is used extensively for scroll-triggered animations and interactions

### Styling System
- **Tailwind CSS v4** with PostCSS configuration
- **CSS Variables**: Defined in `globals.css` for theming
- **Dark Mode**: Basic support with `prefers-color-scheme`
- **Responsive Design**: Mobile-first approach with breakpoints

### Next.js Configuration
- **Standalone output** for deployment
- **Unoptimized images** for static hosting compatibility
- **TypeScript** strict mode enabled

## Content and Localization
- **Language**: Russian (ru_RU locale)
- **Content Focus**: Intermittent fasting app promotion
- **Brand**: FastingPro with green-to-blue gradient branding
- **Icons**: Lucide React icon library

## Key Dependencies
- **Next.js 15.5.2** with React 19
- **Framer Motion 11** for animations
- **Lucide React** for icons
- **Tailwind CSS v4** for styling
- **TypeScript 5.9.2** for type safety