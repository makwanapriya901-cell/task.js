function salaryCalculator(
    name = "Employee",
    basicSalary,
    deduction,
    ...bonuses
) {
    let totalBonus = bonuses.reduce((sum, bonus) => sum + bonus, 0);

    let finalSalary = basicSalary + totalBonus - deduction;

    console.log("Employee Salary Slip");

    console.log(`Name: ${name}`);

    console.log(`Basic Salary: ₹${basicSalary}`);

    console.log(`Total Bonus: ₹${totalBonus}`);

    console.log(`Deduction: ₹${deduction}`);

    console.log(`Final Salary: ₹${finalSalary}`);
}

salaryCalculator("priya", 50000, 2000, 5000, 3000);