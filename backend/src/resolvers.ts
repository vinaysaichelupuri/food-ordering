import { mockFoods, mockOrders, Food, Order } from "./mockData";

export const resolvers = {
  Query: {
    foods: (): Food[] => {
      return mockFoods;
    },
    food: (_: any, { id }: { id: string }): Food | undefined => {
      return mockFoods.find((f) => f.id === id);
    },
    orders: (): Order[] => {
      return mockOrders;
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
