const productData = [
    { id: 1, name: "priya", marks: 85 },
    { id: 2, name: "jyoti", marks: 45 },
    { id: 3, name: "disha", marks: 92 },
    { id: 4, name: "karuna", marks: 65 },
    { id: 5, name: "aarohi", marks: 78 },
    { id: 6, name: "urvashi", marks: 30 }
];

const searchProduct = productData.find(
    product => product.id === 3
);

console.log("Searched Product:");
console.log(searchProduct);

const above70 = productData.filter(
    product => product.marks > 70
);

console.log("\nProducts scoring above 70:");
console.log(above70);

const hasFailed = productData.some(
    product => product.marks < 40
);

console.log("\nAny product failed?");
console.log(hasFailed);

const allPassed = productData.every(
    product => product.marks >= 40
);

console.log("\nAll products passed?");
console.log(allPassed);

const ranking = [...productData].sort(
    (a, b) => b.marks - a.marks
);

console.log("\nProduct Ranking:");

ranking.forEach((product, index) => {
    console.log(
        `${index + 1}. ${product.name} - ${product.marks} marks`
    );
});