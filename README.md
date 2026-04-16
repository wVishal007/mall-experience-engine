# Dubai Mall Sales Deck

A cinematic, interactive Digideck-style sales presentation for Dubai Mall - the world's largest shopping destination.

## Live Demo

🔗 [View Live Demo](https://mall-experience-engine.vercel.app/)

---

## Overview

This is a purpose-built interactive sales tool designed to tell Dubai Mall's story through video, data, and narrative—with the visual polish of a luxury brand and the interactivity of a modern web experience.

### Key Features

- **Video-First Storytelling** — Background video on every slide as the primary visual medium
- **Cinematic Transitions** — Smooth, directional horizontal slide animations (Netflix/Apple-style)
- **Auto-Advancing Slides** — Presentation progresses every 5 seconds
- **Non-Linear Navigation** — Click dots or use arrows to navigate freely
- **Keyboard Controls** — Arrow keys, spacebar, and escape for full control
- **Premium Luxury Aesthetic** — Inspired by Apple, Tesla, Hermès

### Presentation Slides (7 slides)

1. **Hero** — Cinematic introduction with Dubai Mall aerial video
2. **By The Numbers** — Key metrics: 105M+ visitors, 502K m², 1,200+ stores
3. **Retail** — Premium brand portfolio and flagship tenants
4. **Luxury** — Luxury wing positioning with VIP stats
5. **Dining** — World flavors breakdown by category
6. **Entertainment** — Major attractions showcase (Aquarium, Fountain, etc.)
7. **Events** — Venue capacity, booking CTAs, and sales contact

---

## Business Objectives

This deck drives toward specific business actions:

- **Retail Leasing** — Luxury, mid-tier, flagship, and pop-up opportunities
- **Sponsorship & Partnerships** — Brand activation opportunities
- **Event Bookings** — Concerts, corporate events, product launches
- **Venue Inquiries** — Performing Arts Center, Expo halls

---

## Tech Stack

| Layer | Technology |
| ----- | ---------- |
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Icons | Lucide React |
| Images | next/image |

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

---

## Animation Philosophy

### Slide Transitions
- **Directional Flow** — Next slide enters from right, previous enters from left
- **Smooth Easing** — Custom bezier curve `[0.4, 0, 0.2, 1]` for fluid motion
- **Duration** — 1 second for cinematic feel

### Content Reveals
- **Staggered Timing** — Elements animate in sequence with 0.15s delays
- **Entry Animations** — Fade + translate from below
- **Hover States** — Subtle scale (1.03) and translate responses

### Micro-Interactions
- Navigation buttons scale on hover
- Cards lift with subtle shadow changes
- Progress bar smoothly tracks time

---

## Project Structure

```
├── app/
│   ├── page.tsx                    # Main entry with presentation
│   ├── layout.tsx                 # Root layout
│   └── globals.css                # Tailwind + custom properties
│
├── components/
│   ├── presentation/
│   │   ├── Presentation.tsx      # Main presentation component
│   │   ├── PresCtx.tsx           # State management
│   │   └── index.ts              # Exports
│   ├── navigation/               # Navbar, ScrollProgress
│   ├── sections/                 # Website sections (Hero, Retail, etc.)
│   └── loading/                   # LoadingScreen
│
├── data/
│   └── mall.ts                   # Mall data and configurations
│
└── hooks/                         # Custom React hooks
```

---

## Design Decisions

### Why Digideck-Style?

The assignment specified building a presentation deck (not a website) with Digideck references. This implementation features:

- **Fixed viewport presentation** — Full-screen slides, no scrolling
- **Slide-based navigation** — Discrete transitions between content
- **Auto-advancement** — Hands-free viewing option
- **Directional animations** — Clear sense of spatial relationships

### Color Palette

- **Primary**: Amber `#f59e0b` (accent, CTAs)
- **Background**: Near-black `#0a0a0a` (deep, cinematic)
- **Text**: White with varying opacity for hierarchy
- **Gradients**: Amber tones for premium feel

### Typography

- **Headlines**: Bold, tight tracking
- **Body**: Light weight, comfortable reading
- **Labels**: Uppercase with letter-spacing for luxury feel

---

## AI Tools Used

Strategic AI assistance throughout development:

- **Framer Motion** — For cinematic animations and transitions
- **Unsplash** — High-quality stock imagery
- **Coverr** — Free stock videos for background media
- **Design patterns** — Inspired by luxury brand aesthetics

All final code, architecture, and design decisions were made manually to ensure quality.

---

## Responsive Design

- Desktop-first optimized (1280px+ primary target)
- Tablet-friendly navigation
- Touch-friendly controls
- Adapts typography, spacing, and video scaling

---

## Performance Optimizations

- CSS transforms only (60fps animations)
- Lazy-loaded images with next/image
- Optimized video sources
- Minimal layout shift
- Production build under 200KB first load

---

## Deployment

Deploy to Vercel with zero configuration:

```bash
npm run build
vercel deploy
```

Or connect GitHub repository to Vercel for automatic deployments.

---

## What I Would Improve

With more time, I would implement:

- **Phase 2 Modules**:
  - Sponsorship tiers with audience data
  - Leasing paths (luxury, retail, F&B, pop-up)
  - Venue-specific deep dives (PAC, expo halls)
- **Personalization** — Content based on visitor type
- **Analytics** — Engagement tracking for sales teams
- **Mobile** — Touch gestures and swipe navigation
- **Event Booking** — Calendar integration

---

## License

Private — All rights reserved

---

Built for **LIAT Interview Assignment** — Senior Frontend Engineer Role
