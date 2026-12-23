function bankAccount() {
    let balance = 5000;

    let transactions = [];

    function deposit(amount) {
        balance += amount;
        transactions.push(`Deposited: ₹${amount}`);
        console.log(`Deposited ₹${amount}`);
    }

    function withdraw(amount) {
        if (amount <= balance) {
            balance -= amount;
            transactions.push(`Withdrawn: ₹${amount}`);
            console.log(`Withdrawn ₹${amount}`);
        } else {
            console.log("Insufficient Balance!");
        }
    }

    function checkBalance() {
        console.log(`Your Final Balance: ₹${balance}`);
    }

    function showTransactions() {
        console.log("All Transactions:", transactions);
    }

    return { deposit, withdraw, checkBalance, showTransactions };
}

let account = bankAccount();

console.log("Welcome to ABC Bank");

account.deposit(5000);

account.withdraw(2000);

account.withdraw(7000);

account.checkBalance();

account.showTransactions();