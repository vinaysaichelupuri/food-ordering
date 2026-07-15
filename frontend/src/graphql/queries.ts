import { gql } from "@apollo/client";

export const GET_FOODS = gql`
  query GetFoods {
    Foods {
      id
      name
      description
      price
      category
      isAvailable
    }
  }
`;

export const GET_ORDERS = gql`
  query GetOrder {
     Order {
       id
       customerName
       items
       totalAmount
    }
  }
`;
