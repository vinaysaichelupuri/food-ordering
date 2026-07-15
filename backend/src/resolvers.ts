import { mockFoods, mockOrders, Food, Order } from "./mockData";

export const resolvers = {
  Query: {
    // TODO: Implement the 'foods' query resolver
    // Instructions: Return the full list of food items from the 'mockFoods' array.
    foods: (): Food[] => {
      /* Student Code Here */
      const foods = mockFoods;
      return foods;
    },

    // TODO: Implement the 'food' query resolver
    // Arguments: { id: string }
    // Instructions: Find and return the food item from 'mockFoods' matching the given id.
    // Return undefined if no matching food item exists.
    food: (_: any, { id }: { id: string }): Food | undefined => {
      /* Student Code Here */
      const food = mockFoods.find((food) => food.id === id);
      return food;
      return mockFoods.find((food) => food.id === id);
    },

    // TODO: Implement the 'orders' query resolver
    // Instructions: Return all current order items stored in the 'mockOrders' array.
    orders: (): Order[] => {
      const orders = mockOrders;
      return orders;
    },

    // TODO: Implement the 'orders' query resolver
    // Instructions: Return all current order items stored in the 'mockOrders' array.
    orders: (): Order[] => {
      /* Student Code Here */
      const orders = mockOrders;
      return orders;
      throw new Error("Resolver 'orders' is not implemented.");
    },
  },
  Mutation: {
    placeOrder: (
      _: any,
      { customerName, foodIds }: { customerName: string; foodIds: string[] },
    ): Order => {
      if (!customerName || customerName.trim() === "") {
        throw new Error("Customer name is required.");
      }
      if (!foodIds || foodIds.length === 0) {
        throw new Error("At least one food item must be selected.");
      }

      const orderedItems: Food[] = [];
      let totalAmount = 0;

      for (const id of foodIds) {
        const food = mockFoods.find((f) => f.id === id);
        if (!food) {
          throw new Error(`Food item with ID ${id} not found.`);
        }
        if (!food.isAvailable) {
          throw new Error(`Food item "${food.name}" is not available.`);
        }
        orderedItems.push(food);
        totalAmount += food.price;
      }

      // Generate a unique order ID

      const newId = (mockOrders.length + 101).toString();

      const newOrder: Order = {
        id: newId,
        customerName: customerName.trim(),
        items: orderedItems,
        totalAmount: Number(totalAmount.toFixed(2)),
      };

      mockOrders.push(newOrder);
      return newOrder;
    },
  },
};
