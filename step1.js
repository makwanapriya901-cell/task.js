let students = [
    { name: "Student 1", marks: 85 },
    { name: "Student 2", marks: 45 },
    { name: "Student 3", marks: 72 },
    { name: "Student 4", marks: 30 },
    { name: "Student 5", marks: 90 }
];

let result = students.map(student => ({
    ...student,
    status: student.marks >= 50 ? "Pass" : "Fail"
}));

console.log("Student Results:");

result.forEach(student => {
    console.log(`${student.name} : ${student.marks} → ${student.status}`);
});

let passed = result.filter(student => student.status === "Pass");

console.log("Students Who Passed:", passed);

let total = students.reduce((sum, student) => sum + student.marks, 0);

let average = total / students.length;

console.log("Average Marks:", average);