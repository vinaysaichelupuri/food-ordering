import { gql } from "@apollo/client";

// TODO: Write the PLACE_ORDER mutation
// Arguments: $customerName (String!) and $foodIds ([ID!]!)
// Instructions: Construct a mutation named 'PlaceOrder' that accepts the customer name
// and food item IDs, triggers the backend mutation, and requests the returned order details:
// id, customerName, totalAmount, and nested items (id, name, price).
export const PLACE_ORDER = gql`
  # Student Code Here
  mutation placeOrder($customerName: String!, $foodIds: [ID!]!) {
    placeOrder(customerName: $customerName, foodIds: $foodIds) {
      id
      customerName
      totalAmount
      items {
        id
        name
        price
      }
    }
  }
`;
