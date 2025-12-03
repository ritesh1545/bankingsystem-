const readline = require("readline-sync");
// *********************************************************
// Base Class: BankAccount
//**********************************************************
class BankAccount {
    #balance;

    constructor(accountNumber, accountHolderName, initialBalance = 0) {
        this.accountNumber = accountNumber;
        this.accountHolderName = accountHolderName;
        this.#balance = initialBalance;
    }

    deposit(amount) {
        if (amount <= 0) {
            console.log(" Invalid deposit amount.");
            return;
        }
        this.#balance += amount;
        console.log(` Deposited ${amount}. New balance: ${this.#balance}`);
    }

    withdraw(amount) {
        if (amount <= 0) {
            console.log(" Invalid withdrawal amount.");
            return;
        }
        if (amount > this.#balance) {
            console.log(" Insufficient balance.");
            return;
        }
        this.#balance -= amount;
        console.log(` Withdrawn ${amount}. Remaining balance: ${this.#balance}`);
    }

    getBalance() {
        return this.#balance;
    }

    protectedSetBalance(newBalance) {
        this.#balance = newBalance;
    }

    displayAccountInfo() {
        console.log("----- Account Information -----");
        console.log(`Account Number: ${this.accountNumber}`);
        console.log(`Account Holder: ${this.accountHolderName}`);
        console.log(`Balance: ${this.#balance}`);
    }

    calculateInterest() {
        console.log(" No interest for base account.");
    }
}

//***************************************************************************
// SavingsAccount 
//***************************************************************************
class SavingsAccount extends BankAccount {
    constructor(accountNumber, accountHolderName, balance, interestRate) {
        super(accountNumber, accountHolderName, balance);
        this.interestRate = interestRate;
    }

    calculateInterest() {
        let interest = (this.getBalance() * this.interestRate) / 100;
        console.log(` Savings Interest: ${interest}`);
        this.protectedSetBalance(this.getBalance() + interest);
        console.log(`New balance after interest: ${this.getBalance()}`);
    }
}

//******************************************************************************
// CurrentAccount
//******************************************************************************
class CurrentAccount extends BankAccount {
    constructor(accountNumber, accountHolderName, balance, overdraftLimit) {
        super(accountNumber, accountHolderName, balance);
        this.overdraftLimit = overdraftLimit;
    }

    withdraw(amount) {
        const maxWithdraw = this.getBalance() + this.overdraftLimit;

        if (amount <= 0) {
            console.log(" Invalid withdrawal amount.");
            return;
        }

        if (amount > maxWithdraw) {
            console.log(" Overdraft limit exceeded.");
            return;
        }

        this.protectedSetBalance(this.getBalance() - amount);
        console.log(
            ` Withdrawn ${amount}. Remaining balance: ${this.getBalance()}`
        );
    }

    displayAccountInfo() {
        super.displayAccountInfo();
        console.log(`Overdraft Limit: ${this.overdraftLimit}`);
    }
}

//***********************************************************************************
// FixedDepositAccount 
//***********************************************************************************
class FixedDepositAccount extends SavingsAccount {
    constructor(accountNumber, accountHolderName, balance, interestRate, durationInMonths) {
        super(accountNumber, accountHolderName, balance, interestRate);
        this.durationInMonths = durationInMonths;
    }

    withdraw() {
        console.log(" Cannot withdraw before maturity.");
    }

    calculateInterest() {
        let interest = (this.getBalance() * this.interestRate * (this.durationInMonths / 12)) / 100;
        console.log(` Fixed Deposit Interest: ${interest}`);
        this.protectedSetBalance(this.getBalance() + interest);
        console.log(`New balance after FD interest: ${this.getBalance()}`);
    }
}

//******************************************************************************
// Bank Class 
//******************************************************************************
class Bank {
    constructor() {
        this.accounts = [];
    }

    generateAccountNumber() {
        return Math.floor(Math.random() * 90000) + 10000;
    }

    createSavingsAccount(name, balance, interestRate) {
        const accNo = this.generateAccountNumber();
        const acc = new SavingsAccount(accNo, name, balance, interestRate);
        this.accounts.push(acc);
        console.log(` Savings Account Created! Account No: ${accNo}`);
    }

    createCurrentAccount(name, balance, overdraftLimit) {
        const accNo = this.generateAccountNumber();
        const acc = new CurrentAccount(accNo, name, balance, overdraftLimit);
        this.accounts.push(acc);
        console.log(` Current Account Created! Account No: ${accNo}`);
    }

    createFixedDepositAccount(name, balance, interestRate, duration) {
        const accNo = this.generateAccountNumber();
        const acc = new FixedDepositAccount(accNo, name, balance, interestRate, duration);
        this.accounts.push(acc);
        console.log(` Fixed Deposit Account Created! Account No: ${accNo}`);
    }

    findAccountByNumber(accNo) {
        return this.accounts.find(acc => acc.accountNumber == accNo);
    }

    depositToAccount(accNo, amount) {
        const acc = this.findAccountByNumber(accNo);
        if (!acc) return console.log(" Account not found.");
        acc.deposit(amount);
    }

    withdrawFromAccount(accNo, amount) {
        const acc = this.findAccountByNumber(accNo);
        if (!acc) return console.log(" Account not found.");
        acc.withdraw(amount);
    }

    showAccountDetails(accNo) {
        const acc = this.findAccountByNumber(accNo);
        if (!acc) return console.log(" Account not found.");
        acc.displayAccountInfo();
    }

    calculateAccountInterest(accNo) {
        const acc = this.findAccountByNumber(accNo);
        if (!acc) return console.log(" Account not found.");
        acc.calculateInterest();
    }
}

// **********************************************************************
// Menu-driven Program
// **********************************************************************
const bank = new Bank();

console.log("=======================================");
console.log("    Welcome to the Banking System!   ");
console.log("=======================================");

while (true) {
    console.log(`
1. Create Savings Account
2. Create Current Account
3. Create Fixed Deposit Account
4. Deposit Money
5. Withdraw Money
6. Show Account Details
7. Calculate Interest
0. Exit
    `);

    const choice = readline.question("Enter your choice: ");

    switch (choice) {
        case "1":
            const name1 = readline.question("Enter name: ");
            const bal1 = Number(readline.question("Initial balance: "));
            const ir1 = Number(readline.question("Interest rate: "));
            bank.createSavingsAccount(name1, bal1, ir1);
            break;

        case "2":
            const name2 = readline.question("Enter name: ");
            const bal2 = Number(readline.question("Initial balance: "));
            const od = Number(readline.question("Overdraft limit: "));
            bank.createCurrentAccount(name2, bal2, od);
            break;

        case "3":
            const name3 = readline.question("Enter name: ");
            const bal3 = Number(readline.question("Initial balance: "));
            const ir3 = Number(readline.question("Interest rate: "));
            const dur = Number(readline.question("Duration (months): "));
            bank.createFixedDepositAccount(name3, bal3, ir3, dur);
            break;

        case "4":
            const accD = readline.question("Enter account number: ");
            const amtD = Number(readline.question("Amount to deposit: "));
            bank.depositToAccount(accD, amtD);
            break;

        case "5":
            const accW = readline.question("Enter account number: ");
            const amtW = Number(readline.question("Amount to withdraw: "));
            bank.withdrawFromAccount(accW, amtW);
            break;

        case "6":
            const accI = readline.question("Enter account number: ");
            bank.showAccountDetails(accI);
            break;

        case "7":
            const accInt = readline.question("Enter account number: ");
            bank.calculateAccountInterest(accInt);
            break;

        case "0":
            console.log(" Exiting... Thank you for using the Banking System!");
            process.exit();

        default:
            console.log(" Invalid choice. Try again.");
    }
}


