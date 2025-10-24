// ********************
// Last Names: Gonzales
// Language: JavaScript
// Paradigm(s): Procedural, Functional, Object-Oriented
// ********************

// Comments: Includes helper functions and utilities

// turns readline into promise-based so await can be used
function question(promptText) {
    return new Promise(resolve => {
        global.rl.question(promptText, ans => resolve(ans));
    });
}
  
async function pauseToMainMenu() {
    await question("\nPress ENTER to go back to the Main Menu...");
    console.clear();
}
  
// format numbers to 2 decimal places
function fmt(num) {
    return Number(num).toFixed(2);
}

module.exports = { question, pauseToMainMenu, fmt };
  