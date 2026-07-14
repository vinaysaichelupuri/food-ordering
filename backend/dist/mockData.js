"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mockOrders = exports.mockFoods = void 0;
exports.mockFoods = [
    {
        id: "1",
        name: "Margherita Pizza",
        description: "Classic pizza with fresh mozzarella, tomatoes, and basil",
        price: 12.99,
        category: "Pizza",
        isAvailable: true
    },
    {
        id: "2",
        name: "Pepperoni Pizza",
        description: "Spicy pepperoni, mozzarella cheese, and signature tomato sauce",
        price: 14.99,
        category: "Pizza",
        isAvailable: true
    },
    {
        id: "3",
        name: "Caesar Salad",
        description: "Crisp romaine lettuce, croutons, parmesan cheese, and Caesar dressing",
        price: 9.99,
        category: "Salad",
        isAvailable: true
    },
    {
        id: "4",
        name: "Chicken Alfredo Pasta",
        description: "Fettuccine pasta in rich, creamy Alfredo sauce topped with grilled chicken",
        price: 16.99,
        category: "Pasta",
        isAvailable: true
    },
    {
        id: "5",
        name: "Classic Cheeseburger",
        description: "Juicy beef patty, cheddar cheese, lettuce, tomato, and special sauce on a brioche bun",
        price: 11.49,
        category: "Burgers",
        isAvailable: true
    },
    {
        id: "6",
        name: "Veggie Burger",
        description: "Plant-based patty, lettuce, tomato, onion, and vegan mayo on a whole wheat bun",
        price: 10.99,
        category: "Burgers",
        isAvailable: true
    },
    {
        id: "7",
        name: "French Fries",
        description: "Crispy golden potato fries seasoned with salt",
        price: 4.49,
        category: "Sides",
        isAvailable: true
    },
    {
        id: "8",
        name: "Garlic Bread",
        description: "Toasted baguette slices brushed with garlic butter and fresh parsley",
        price: 5.99,
        category: "Sides",
        isAvailable: true
    },
    {
        id: "9",
        name: "Chocolate Lava Cake",
        description: "Warm chocolate cake with a molten chocolate center, served with vanilla ice cream",
        price: 7.99,
        category: "Dessert",
        isAvailable: false
    },
    {
        id: "10",
        name: "Tiramisu",
        description: "Traditional Italian dessert with coffee-soaked ladyfingers and mascarpone cream",
        price: 8.49,
        category: "Dessert",
        isAvailable: true
    }
];
exports.mockOrders = [
    {
        id: "101",
        customerName: "Alice Smith",
        items: [exports.mockFoods[0], exports.mockFoods[7]],
        totalAmount: 18.98
    },
    {
        id: "102",
        customerName: "Bob Jones",
        items: [exports.mockFoods[3], exports.mockFoods[2]],
        totalAmount: 26.98
    },
    {
        id: "103",
        customerName: "Charlie Brown",
        items: [exports.mockFoods[4], exports.mockFoods[6]],
        totalAmount: 15.98
    }
];
