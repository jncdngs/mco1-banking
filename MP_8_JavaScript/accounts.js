// ********************
// Last Names: Gonzales
// Language: JavaScript
// Paradigm(s): Procedural, Functional, Object-Oriented
// ********************

// Comments: Includes account registration, deposit, & withdrawal

const { question, pauseToMainMenu, fmt } = require("./utils");
const { convertToPHP, exchangeRates } = require("./exchange");

const accounts = []; // stores accounts

async function registerAccount() {
    console.log("Register Account Name");
    const name = await question("Account Name: ");

    if (!name.trim()) {
        console.log("Invalid name. Please try again.");
        await pauseToMainMenu();
        return;
    }

    const newAcc = {
        name: name.trim(),
        balance: 0.0,
        currency: "PHP" // PHP is base currency
    };

    accounts.push(newAcc);
    console.log(`\nAccount Created: ${newAcc.name} \nBalance: ${fmt(newAcc.balance)} \nAccount Currency: ${newAcc.currency}`);
    await pauseToMainMenu();
}

// deposit
async function depositAmount() {
    console.log("Deposit Amount");
    const name = await question("Account Name: ");
    const account = accounts.find(a => a.name.toLowerCase() === name.toLowerCase());

    if (!account) {
        console.log("Account not found.");
        await pauseToMainMenu();
        return;
    }

    console.log("\nSelect Deposit Currency:");
    console.log("[1] Philippine Peso (PHP)");
    console.log("[2] United States Dollar (USD)");
    console.log("[3] Japanese Yen (JPY)");
    console.log("[4] British Pound Sterling (GBP)");
    console.log("[5] Euro (EUR)");
    console.log("[6] Chinese Yuan Renminni (CNY)");

    console.log("\nAccount Currency: Philippine Peso (PHP)\n")

    const choice = await question("Select currency option: ");
    const currencyMap = { 1: "PHP", 2: "USD", 3: "JPY", 4: "GBP", 5: "EUR", 6: "CNY" };
    const selectedCurrency = currencyMap[parseInt(choice)];

    if (!selectedCurrency) {
        console.log("Invalid currency selection.");
        await pauseToMainMenu();
        return;
    }

    const amountStr = await question(`Deposit Amount (${selectedCurrency}): `);
    const amount = parseFloat(amountStr);

    if (isNaN(amount) || amount <= 0) {
        console.log("Invalid deposit amount! Must be greater than 0.");
        await pauseToMainMenu();
        return;
    }

    // if foreign currency, convert to PHP first (this is for deposit)
    let convertedAmount = amount;

    if (selectedCurrency !== "PHP") {
        const rate = exchangeRates[selectedCurrency];
        if (!rate || rate <= 0) {
            console.log("Missing exchange rate. Please record exchange rates first using option [5].");
            await pauseToMainMenu();
            return;
        }
        convertedAmount = convertToPHP(amount, selectedCurrency);
        console.log(`Converted ${fmt(amount)} ${selectedCurrency} -> ${fmt(convertedAmount)} PHP`);
    }

    account.balance += convertedAmount;
    console.log(`Deposit successful! New balance: ${fmt(account.balance)} PHP`);
    await pauseToMainMenu();
}

// withdraw
async function withdrawAmount() {
    console.log("Withdraw Amount");
    const name = await question("Account Name: ");
    const account = accounts.find(a => a.name.toLowerCase() === name.toLowerCase());

    if (!account) {
        console.log("Account not found.");
        await pauseToMainMenu();
        return;
    }

    console.log(`Current Balance: ${fmt(account.balance)} PHP`);
    console.log("\nSelect Withdrawal Currency:");
    console.log("[1] Philippine Peso (PHP)");
    console.log("[2] United States Dollar (USD)");
    console.log("[3] Japanese Yen (JPY)");
    console.log("[4] British Pound Sterling (GBP)");
    console.log("[5] Euro (EUR)");
    console.log("[6] Chinese Yuan Renminni (CNY)");

    const choice = await question("Select currency option: ");
    const currencyMap = { 1: "PHP", 2: "USD", 3: "JPY", 4: "GBP", 5: "EUR", 6: "CNY" };
    const selectedCurrency = currencyMap[parseInt(choice)];

    if (!selectedCurrency) {
        console.log("Invalid currency selection.");
        await pauseToMainMenu();
        return;
    }

    const amountStr = await question(`Withdraw Amount (${selectedCurrency}): `);
    const amount = parseFloat(amountStr);

    if (isNaN(amount) || amount <= 0) {
        console.log("Invalid amount! Must be greater than 0. Withdrawal denied.");
        await pauseToMainMenu();
        return;
    }

    // if foreign currency, convert to PHP first (this is for withdrawal)
    let amountInPHP = amount;
    if (selectedCurrency !== "PHP") {
        const rate = exchangeRates[selectedCurrency];
        if (!rate || rate <= 0) {
            console.log("Missing exchange rate. Please record exchange rates first using option [5].");
            await pauseToMainMenu();
            return;
        }
        amountInPHP = convertToPHP(amount, selectedCurrency);
        console.log(`Converted ${fmt(amount)} ${selectedCurrency} -> ${fmt(amountInPHP)} PHP`);
    }

    // validation to check if sufficient PHP balance
    if (amountInPHP > account.balance) {
        console.log("Invalid amount! Insufficient funds. Withdrawal denied.");
        await pauseToMainMenu();
        return;
    }

    account.balance -= amountInPHP;
    console.log(`Withdrawal successful! You withdrew ${fmt(amount)} ${selectedCurrency}.`);
    console.log(`New balance: ${fmt(account.balance)} PHP`);
    await pauseToMainMenu();
}

module.exports = { registerAccount, depositAmount, withdrawAmount, accounts };
