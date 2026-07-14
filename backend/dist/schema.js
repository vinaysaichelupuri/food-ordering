"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.typeDefs = void 0;
exports.typeDefs = `#graphql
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

  type Query {
    foods: [Food!]!
    food(id: ID!): Food
    orders: [Order!]!
  }

  type Mutation {
    placeOrder(
      customerName: String!
      foodIds: [ID!]!
    ): Order!
  }
`;
