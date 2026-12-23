let cart = [
    { name: "Laptop", price: 700, quantity: 1 },
    { name: "Mouse", price: 300, quantity: 2 },
    { name: "Keyboard", price: 800, quantity: 1 }
];

let products = cart.map(item => ({
    ...item,
    total: item.price * item.quantity
}));

console.log("Your Shopping Cart:");

products.forEach(item => {
    console.log(`${item.name} = ₹${item.total}`);
});

let finalBill = products.reduce((sum, item) => sum + item.total, 0);

let expensive = products.filter(item => item.price > 500);

console.log("Products Above ₹500:", expensive);

console.log(`Final Bill: ₹${finalBill}`);