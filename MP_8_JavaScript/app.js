// ********************
// Last Names: Gonzales
// Language: JavaScript
// Paradigm(s): Procedural, Functional, Object-Oriented
// ********************

// Comments: Run this file using "node app.js"

const readline = require("readline");     // reads input from user

// creates one shared readline interface so no double inputs
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
    });
global.rl = rl;     // makes it global and usable for all files

// import functions from other modules
const { registerAccount, depositAmount, withdrawAmount, accounts } = require("./accounts");
const { recordExchangeRate, currencyExchange, exchangeRates } = require("./exchange");
const { showInterestAmount } = require("./interest");
const { question, pauseToMainMenu } = require("./utils");

// main menu 
async function mainMenu() {
    console.clear();
    console.log("Welcome to the JS Banking and Currency Exchange Application!\n");

    let running = true;       // keeps looping until exit

    while (running) {
        console.log("=== Main Menu ===");
        console.log("[1] Register Account Name");
        console.log("[2] Deposit Amount");
        console.log("[3] Withdraw Amount");
        console.log("[4] Currency Exchange");
        console.log("[5] Record Exchange Rates");
        console.log("[6] Show Interest Amount");
        console.log("[7] Exit\n");

        const choice = await question("Select option: ");
        console.clear();

        switch (choice.trim()) {    // trim removes extra space from input
            case "1":
                await registerAccount();
                break;
            case "2":
                await depositAmount();
                break;
            case "3":
                await withdrawAmount();
                break;
            case "4":
                await currencyExchange();
                break;
            case "5":
                await recordExchangeRate();
                break;
            case "6":
                await showInterestAmount();
                break;
            case "7":
                running = false;
                break;
            default:
                console.log("Invalid option! Please try again.\n");
                break;
        }
    }

    console.log("Thank you for using the JS Banking and Currency Exchange Application!");
    rl.close();      
}

mainMenu();
