import { gql } from '@apollo/client';

// TODO: Write the GET_FOODS query
// Instructions: Construct a GraphQL query named 'GetFoods' that fetches the food menu.
// Expected fields for each food item: id, name, description, price, category, isAvailable.
export const GET_FOODS = gql`
  query: (id: $id, name: $name, description: $description, price: $price, category: $category, isAvailable: $isAvailable ){
   foodItem(
   id
   name
   description
   price
   category
   isAvailable
   )
  }

`;

// TODO: Write the GET_ORDERS query
// Instructions: Construct a GraphQL query named 'GetOrders' that fetches the list of orders.
// Expected fields for each order: id, customerName, totalAmount, and nested items (id, name, price).
export const GET_ORDERS = gql`
  student(id: $id, customerName: $customerName, totalAmount: $totalAmount){
    id
    customerName
    items {
     id
     name
     price
    }
    totalAmount
  }
`;
