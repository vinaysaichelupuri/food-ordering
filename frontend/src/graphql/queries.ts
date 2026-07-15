import { gql } from '@apollo/client';

// TODO: Write the GET_FOODS query
// Instructions: Construct a GraphQL query named 'GetFoods' that fetches the food menu.
// Expected fields for each food item: id, name, description, price, category, isAvailable.
export const GET_FOODS = gql`
  query Foods {
    Food {
      id
      name
      description
      price
      category
      isAvailable
    }
  }
`;

// TODO: Write the GET_ORDERS query
// Instructions: Construct a GraphQL query named 'GetOrders' that fetches the list of orders.
// Expected fields for each order: id, customerName, totalAmount, and nested items (id, name, price).
export const GET_ORDERS = gql`
  query Orders {
    Order {
      id
      customerName
      totalAmount
      Food {
        id
        name
        price
      }
    }
  }
`;
