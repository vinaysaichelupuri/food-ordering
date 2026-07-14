# Full-Stack GraphQL Food Ordering Application

A premium, fully-functional food ordering application featuring a Node.js + TypeScript + Apollo Server backend and a React + TypeScript + Vite + Apollo Client frontend.

## Project Structure

```text
food-ordering-app/
├── backend/          # Node.js + TypeScript + Apollo Server (GraphQL API)
│   ├── src/
│   │   ├── mockData.ts    # In-memory datasets (Foods & Orders)
│   │   ├── schema.ts      # GraphQL SDL (Types, Queries, Mutations)
│   │   ├── resolvers.ts   # Core business logic & validations
│   │   └── index.ts       # Server entry point
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/         # React + TypeScript + Vite + Apollo Client
    ├── src/
    │   ├── components/    # Reusable user interface components
    │   ├── graphql/       # GraphQL queries & mutations
    │   │   ├── queries.ts
    │   │   └── mutations.ts
    │   ├── App.tsx        # Main application state and dashboard layout
    │   ├── index.css      # Custom premium glassmorphic CSS styling
    │   └── main.tsx       # App bootstrap & Apollo Client setup
    ├── package.json
    └── tsconfig.json
```

---

## Getting Started

Follow these steps to run the application locally. Make sure you have **Node.js** (v18+) and **npm** installed.

### 1. Launch the Backend Server

The backend runs on **port 4000** and serves the GraphQL Playground.

```bash
cd backend
npm install
npm run dev
```

- Server endpoint: `http://localhost:4000/`

### 2. Launch the Frontend Application

The frontend runs on **port 5174** (or falls back to 5173 if free).

```bash
cd frontend
npm install
npm run dev
```

- Application endpoint: `http://localhost:5174/`

---

## Features

- **Gourmet Food Menu**: Displays 10 different food items categorized with descriptions, pricing, and availability states.
- **Form Validation**: Automatically validates that customer names are specified and selected items are available before processing orders.
- **In-Memory Ledger**: Tracks orders in real-time. Any orders placed through the interface update the order history immediately.
- **Premium Glassmorphic UI**: Custom, raw dark-theme CSS with interactive animations, glow triggers, and responsive layouts.
