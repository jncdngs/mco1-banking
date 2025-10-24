// ********************
// Last Names: Gonzales
// Language: JavaScript
// Paradigm(s): Procedural, Functional, Object-Oriented
// ********************

// Comments: Includes calculation of interest 

const { question, pauseToMainMenu } = require("./utils");
const { accounts } = require("./accounts");

const ANNUAL_INTEREST = 0.05;     // 5% per annum

// format cents (integer) to "xxxx.yy"
function fmtFromCents(cents) {
    // ensures integer
    const c = Math.round(cents);
    const whole = Math.floor(Math.abs(c) / 100);
    const fraction = Math.abs(c) % 100;
    const sign = c < 0 ? "-" : "";
    return `${sign}${whole}.${String(fraction).padStart(2, "0")}`;
}

// formats to number and 2 decimal places
function fmtNumber(n) {
    return Number(n).toFixed(2);
}

async function showInterestAmount() {
    console.log("Show Interest Amount");
    const name = await question("Account Name: ");
    const account = accounts.find(a => a.name.toLowerCase() === name.toLowerCase());

    if (!account) {
        console.log("Account not found.");
        await pauseToMainMenu();
        return;
    }

    const initialBalance = Number(account.balance);
    if (Number.isNaN(initialBalance) || initialBalance <= 0) {
        console.log("Insufficient balance. Cannot compute interest.");
        await pauseToMainMenu();
        return;
    }

    console.log(`\nAccount Name: ${account.name}`);
    console.log(`Current Balance: ${fmtNumber(initialBalance)} PHP`);
    console.log(`Currency: PHP`);
    console.log(`Interest Rate: ${ANNUAL_INTEREST * 100}%\n`);

    const daysStr = await question("Total Number of Days: ");
    const numDays = parseInt(daysStr, 10);
    if (Number.isNaN(numDays) || numDays <= 0) {
        console.log("Invalid number of days.");
        await pauseToMainMenu();
        return;
    }

    // convert starting balance to whole cents to avoid rounding errors
    let balanceCents = Math.round(initialBalance * 100);

    // dailyRate used to compute interest cents, keep as float
    const dailyRate = ANNUAL_INTEREST / 365;

    // print header
    console.log("\nDay | Interest | Balance");

    for (let day = 1; day <= numDays; day++) {
        // interest in cents = round( balanceCents * dailyRate )
        const interestCents = Math.round(balanceCents * dailyRate);

        // add to balance (both integer cents)
        balanceCents += interestCents;

        // prepares display strings
        const interestDisplay = fmtFromCents(interestCents).padStart(8);
        const balanceDisplay = fmtFromCents(balanceCents);

        // table formatting
        console.log(`${String(day).padEnd(4)}| ${interestDisplay} | ${balanceDisplay}`);
    }

    await pauseToMainMenu();
}

module.exports = { showInterestAmount };
