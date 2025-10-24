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

// recording exchange rates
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

    const rateStr = await question("Exchange Rate: ");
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

// currency conversion
async function currencyExchange() {
    console.log("Currency Exchange\n");
    console.log("Foreign Currency Exchange (Convert TO PHP)\n");

    showCurrencyMenu();

    const choice = await question("Select Exchange Currency: ");
    const currencyMap = {
        1: "PHP",
        2: "USD",
        3: "JPY",
        4: "GBP",
        5: "EUR",
        6: "CNY"
    };

    const selected = currencyMap[parseInt(choice)];

    if (!selected || selected === "PHP") {
        console.log("PHP is already the base currency. Please select a foreign currency.");
        await pauseToMainMenu();
        return;
  }

    const rate = exchangeRates[selected];
    
    if (!rate || rate <= 0) {
        console.log("Missing exchange rate. Please record exchange rates first using option [5].");
        await pauseToMainMenu();
        return;
    }

    const amountStr = await question(`Exchange Amount (${selected}): `);
    const amount = parseFloat(amountStr);

    if (isNaN(amount) || amount <= 0) {
        console.log("Invalid amount entered.");
        await pauseToMainMenu();
        return;
    }

    const result = convertToPHP(amount, selected);

    console.log("\n=== Exchange Summary ===");
    console.log(`Base Currency: PHP`);
    console.log(`Exchange Currency: ${selected}`);
    console.log(`Exchange Amount: ${fmt(amount)} ${selected}`);
    console.log(`Final Exchanged Amount: ${fmt(result)} PHP`);

    await pauseToMainMenu();
}

// formula for currency conversion
function convertToPHP(amount, currency) {
    if (!exchangeRates[currency] || exchangeRates[currency] <= 0) 
        return NaN;
    return amount * exchangeRates[currency];
}

module.exports = { recordExchangeRate, currencyExchange, exchangeRates, convertToPHP };
