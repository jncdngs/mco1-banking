// ********************
// Last Names: Gonzales
// Language: JavaScript
// Paradigm(s): Procedural, Functional, Object-Oriented
// ********************

// Comments: Includes exchange rates & currency conversion

const { question, pauseToMainMenu, fmt } = require("./utils");

const exchangeRates = {
    PHP: 1.0,     // base currency
    USD: 0,
    JPY: 0,
    GBP: 0,
    EUR: 0,
    CNY: 0
};

function showCurrencyMenu() {
    console.log("[1] Philippine Peso (PHP)");
    console.log("[2] United States Dollar (USD)");
    console.log("[3] Japanese Yen (JPY)");
    console.log("[4] British Pound Sterling (GBP)");
    console.log("[5] Euro (EUR)");
    console.log("[6] Chinese Yuan Renminni (CNY)\n");
}

// record exchange rates (foreign currency -> PHP)
async function recordExchangeRate() {
    console.log("Record Exchange Rate\n");

    showCurrencyMenu();
    
    const choice = await question("Select Foreign Currency: ");
    const num = parseInt(choice);

    const currencyMap = {
        1: "PHP",
        2: "USD",
        3: "JPY",
        4: "GBP",
        5: "EUR",
        6: "CNY"
    };

    const selected = currencyMap[num];
    
    // validation of inputs
    if (!selected || selected === "PHP") {
        console.log("PHP is already the base currency. Please select a foreign currency.");
        await pauseToMainMenu();
        return;
    }

    const rateStr = await question("Exchange Rate (1 " + selected + " = ? PHP): ");
    const rate = parseFloat(rateStr);

    if (isNaN(rate) || rate <= 0) {
        console.log("Invalid exchange rate.");
        await pauseToMainMenu();
        return;
    }

    exchangeRates[selected] = rate;
    console.log(`\nExchange rate recorded successfully! 1 ${selected} = ${fmt(rate)} PHP`);

    await pauseToMainMenu();
}

// currency conversion (any currency -> any currency)
async function currencyExchange() {
    console.log("Currency Exchange\n");

    showCurrencyMenu();

    const srcChoice = await question("Select Source Currency: ");
    const dstChoice = await question("Select Excahnge Currency: ");

    const currencyMap = {
        1: "PHP",
        2: "USD",
        3: "JPY",
        4: "GBP",
        5: "EUR",
        6: "CNY"
    };

    const source = currencyMap[parseInt(srcChoice)];
    const target = currencyMap[parseInt(dstChoice)];

    // validation of user inputs
    if (!source || !target) {
        console.log("Invalid selection. Please try again.");
        await pauseToMainMenu();
        return;
    }

    if (source === target) {
        console.log("Source and Exchange Currencies cannot be the same.");
        await pauseToMainMenu();
        return;
    }

    const srcRate = exchangeRates[source];
    const dstRate = exchangeRates[target];

    // ensure rates exist for both currencies
    if (!srcRate || !dstRate || srcRate <= 0 || dstRate <= 0) {
        console.log("Missing exchange rate(s). Please record exchange rates first using option [5].");
        await pauseToMainMenu();
        return;
    }

    const amountStr = await question(`Enter amount in ${source}: `);
    const amount = parseFloat(amountStr);

    if (isNaN(amount) || amount <= 0) {
        console.log("Invalid amount entered.");
        await pauseToMainMenu();
        return;
    }

    // convert directly between currencies using rate ratio
    const finalAmount = amount * (dstRate / srcRate);

    console.log("\n=== Exchange Summary ===");
    console.log(`Source Currency: ${source}`);
    console.log(`Exchange Currency: ${target}`);
    console.log(`Amount: ${fmt(amount)} ${source}`);
    console.log(`Converted Amount: ${fmt(finalAmount)} ${target}`);

    await pauseToMainMenu();
}

// formula for foreign -> PHP conversion (used by deposit/withdraw)
function convertToPHP(amount, currency) {
    if (!exchangeRates[currency] || exchangeRates[currency] <= 0)
        return NaN;
    return amount * exchangeRates[currency];
}

module.exports = { recordExchangeRate, currencyExchange, exchangeRates, convertToPHP };