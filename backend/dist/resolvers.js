"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolvers = void 0;
const mockData_1 = require("./mockData");
exports.resolvers = {
    Query: {
        foods: () => {
            return mockData_1.mockFoods;
        },
        food: (_, { id }) => {
            return mockData_1.mockFoods.find(f => f.id === id);
        },
        orders: () => {
            return mockData_1.mockOrders;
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
                const food = mockData_1.mockFoods.find(f => f.id === id);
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
                totalAmount: Number(totalAmount.toFixed(2))
            };
            mockData_1.mockOrders.push(newOrder);
            return newOrder;
        }
    }
};
