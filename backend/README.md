# GraphQL Food Ordering Backend

This is the backend for the Food Ordering application, built with **Node.js**, **TypeScript**, and **Apollo Server**. It uses an in-memory mock database to store food items and placed orders.

## Tech Stack

- **Node.js** & **TypeScript**
- **Apollo Server** & **GraphQL** (v4)
- **ts-node-dev** (hot-reloading for TypeScript development)

---

## GraphQL Schema

The GraphQL API exposes the following Schema Definition:

### Types

```graphql
type Food {
  id: ID!
  name: String!
  description: String!
  price: Float!
  category: String!
  isAvailable: Boolean!
}

type Order {
  id: ID!
  customerName: String!
  items: [Food!]!
  totalAmount: Float!
}
```

### Operations

```graphql
type Query {
  foods: [Food!]!          # Fetches all food menu items
  food(id: ID!): Food       # Fetches a specific food item by ID
  orders: [Order!]!         # Fetches all placed orders
}

type Mutation {
  placeOrder(
    customerName: String!
    foodIds: [ID!]!
  ): Order!                 # Places an order, calculates total, and appends to in-memory ledger
}
```

---

## Order Placement Validation Logic

When calling the `placeOrder` mutation, the server executes the following checks:
1. Validates that `customerName` is a non-empty string.
2. Validates that `foodIds` contains at least one ID.
3. Checks if every food ID exists in the menu catalog.
4. Checks if every requested food item is currently marked as `isAvailable: true`. If any item is sold out, it returns a descriptive GraphQL error.
5. Tallies the total amount and returns the newly generated `Order` object.

---

## Getting Started

### Installation

Install dependencies:

```bash
npm install
```

### Run in Development Mode

Starts the Apollo Server with hot-reloading:

```bash
npm run dev
```

The server will be available at:
`http://localhost:4000/`
You can open this URL in your browser to access the Apollo Sandbox / GraphQL playground.

### Production Build

Compiles TypeScript to CJS in `dist/`:

```bash
npm run build
npm start
```
