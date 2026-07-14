# React + Vite Food Ordering Frontend

This is the frontend dashboard for the Food Ordering application, built with **React**, **TypeScript**, **Vite**, and **Apollo Client**.

## Features

- **Dynamic Food Grid**: Shows all foods inside responsive, interactive cards with category tags, pricing, and availability states.
- **Availability State Controls**: Sold-out food items (such as the Chocolate Lava Cake) have their "Add to Order" buttons disabled and cards dimmed to reflect availability.
- **Interactive Cart & Order Summary**: Displays selected items and computes the running total in real time.
- **GraphQL Integration**: Connects with the Apollo Server GraphQL backend for state management and mutations, refetching query data automatically upon successful order placement.
- **Premium CSS Aesthetics**: Implements custom raw CSS (no external component libraries) including:
  - Deep indigo/purple gradient dark mode.
  - Glassmorphic panels with blurred backdrops and subtle borders.
  - Hover micro-animations on cards and custom glowing button effects.
  - Color-coded availability indicators (Emerald green for active, Ruby red for sold out).
  - Modern typography import (Outfit & Plus Jakarta Sans).

---

## Tech Stack

- **React** (v19) & **Vite**
- **TypeScript**
- **Apollo Client** (v3) & **graphql**
- **Vanilla CSS**

---

## Getting Started

### Installation

Install dependencies:

```bash
npm install
```

### Run in Development Mode

Starts the Vite local server:

```bash
npm run dev
```

The application will be served at:
`http://localhost:5174/` (or fallback port if 5173/5174 are occupied).

### Build for Production

Builds and bundles the application:

```bash
npm run build
```

This compiles TypeScript and outputs production assets to `dist/`. To test the production build locally:

```bash
npm run preview
```
