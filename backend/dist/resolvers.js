"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolvers = void 0;
const mockData_1 = require("./mockData");
exports.resolvers = {
    Query: {
        // TODO: Implement the 'foods' query resolver
        // Instructions: Return the full list of food items from the 'mockFoods' array.
        foods: () => {
            /* Student Code Here */
            throw new Error("Resolver 'foods' is not implemented.");
        },
        // TODO: Implement the 'food' query resolver
        // Arguments: { id: string }
        // Instructions: Find and return the food item from 'mockFoods' matching the given id.
        // Return undefined if no matching food item exists.
        food: (_, { id }) => {
            /* Student Code Here */
            throw new Error("Resolver 'food' is not implemented.");
        },
        // TODO: Implement the 'orders' query resolver
        // Instructions: Return all current order items stored in the 'mockOrders' array.
        orders: () => {
            /* Student Code Here */
            throw new Error("Resolver 'orders' is not implemented.");
        }
    },
    Mutation: {
        placeOrder: (_, { customerName, foodIds }) => {
            if (!customerName || customerName.trim() === "") {
                throw new Error("Customer name is required.");
            }
            if (!foodIds || foodIds.length === 0) {
                throw new Error("At least one food item must be selected.");
            }
            const orderedItems = [];
            let totalAmount = 0;
            for (const id of foodIds) {
                const food = mockData_1.mockFoods.find((f) => f.id === id);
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
            const newId = (mockData_1.mockOrders.length + 101).toString();
            const newOrder = {
                id: newId,
                customerName: customerName.trim(),
                items: orderedItems,
                totalAmount: Number(totalAmount.toFixed(2)),
            };
            mockData_1.mockOrders.push(newOrder);
            return newOrder;
        }
    }
};
