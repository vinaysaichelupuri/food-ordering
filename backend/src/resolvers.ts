import { mockFoods, mockOrders, Food, Order } from "./mockData";

export const resolvers = {
  Query: {
    // TODO: Implement the 'foods' query resolver
    // Instructions: Return the full list of food items from the 'mockFoods' array.
    foods: (_parent: undefined, args: Food): Food[] => {
      return mockFoods;
    },

    // TODO: Implement the 'food' query resolver
    // Arguments: { id: string }
    // Instructions: Find and return the food item from 'mockFoods' matching the given id.
    // Return undefined if no matching food item exists.
    food: (_: any, { id }: { id: string }): Food | undefined => {
      return mockFoods.find((f) => f.id === id);
    },

    // TODO: Implement the 'orders' query resolver
    // Instructions: Return all current order items stored in the 'mockOrders' array.
    orders: (): Order[] => {
      return mockOrders;
    },
  },
  Mutation: {
    placOrder: (
      _: any,
      { customerName, foodIds }: { customerName: string; foodIds: string[] },
    ): Order => {
      if (!customerName) {
        throw new Error("Customer name is required.");
      }
      if (!foodIds || foodIds.length === 0) {
        throw new Error("At least one item should be select");
      }

      const orderedItems: Food[] = [];
      let totalAmount = 0;

      for (const id of foodIds) {
        const food = mockFoods.find((f) => f.id === id);
        if (!food) {
          throw new Error(`Food item with ID not found.`);
        }
        if (!food.isAvailable) {
          throw new Error(`Food item is not available.`);
        }
        orderedItems.push(food);
        totalAmount = totalAmount + food.price;
      }
      const newId = (mockOrders.length + 101).toString();

      const newOrder: Order = {
        id: newId,
        customerName: customerName.trim(),
        items: orderedItems,
        totalAmount: Number(totalAmount),
      };

      mockOrders.push(newOrder);
      return newOrder;
    },
  },
};
