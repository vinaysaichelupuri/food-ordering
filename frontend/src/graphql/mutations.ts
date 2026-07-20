import { gql } from '@apollo/client';
export const PLACE_ORDER = gql`
  # Student Code Here
  mutation PLACE_ORDER ($customerName: String!, $foodIds:[ID!]!) {
    placeOrder(
      customerName: $customerName     
      foodIds:$foodIds 
    ){
      id
      customerName
      totalAmount
      items{
        id
        name
        price
      }
      }
  }
`;
