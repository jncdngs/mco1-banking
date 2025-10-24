# ********************
# Last names: SALAO
# Language: R
# Paradigm(s): Procedural
# ********************

# How to run this code in VS code?
# Step 1: save the code use ctrl + s
# Step 2: ctrl + shift + p
# Step 3: ctrl + shift + enter or click play/run button

# this is where we store the user's account info
userAcc <- list(
  name = "N/A",
  balance = 0.0,
  currency = "PHP"
)

# default exchange rates (PHP is the base currency)
rates <- list(
  PHP = 1.00,
  USD = 58.50,
  JPY = 0.38,
  GBP = 70.20,
  EUR = 62.10,
  CNY = 8.10
)

# lets the user register their account
registerAcc <- function() {
  cat("\n## Register Account Name\n")
  accName <- readline("Enter Account Name: ")
  userAcc$name <<- accName
  cat("Account Name:", userAcc$name, "\n")
}

# for depositing money into the account
depositMoney <- function() {
  # checks if account is registered
  if (userAcc$name == "N/A") {
    cat("\nPlease register an account first (Option 1).\n")
    return()
  }

  cat("\n## Deposit Amount\n")
  cat("Account Name:", userAcc$name, "\n")
  cat("Current Balance:", sprintf("%.2f", userAcc$balance), "PHP\n")

  # shows the list of currencies
  currs <- names(rates)
  for (i in 1:length(currs)) {
    cat("[", i, "] ", currs[i], "\n", sep = "")
  }

  currChoice <- as.integer(readline("Select currency to deposit: "))
  if (is.na(currChoice) || currChoice < 1 || currChoice > length(currs)) {
    cat("Invalid currency selection.\n")
    return()
  }

  curr <- currs[currChoice]
  amt <- as.numeric(readline(paste("Deposit Amount (", curr, "): ", sep = "")))
  if (is.na(amt) || amt <= 0) {
    cat("Invalid deposit amount.\n")
    return()
  }

  # converts the amount to PHP if not already PHP
  if (curr != "PHP") {
    amtPHP <- amt * rates[[curr]]
    cat("Converted Amount in PHP:", sprintf("%.2f", amtPHP), "\n")
  } else {
    amtPHP <- amt
  }

  # updates the user's balance
  userAcc$balance <<- userAcc$balance + amtPHP
  cat("Updated Balance:", sprintf("%.2f", userAcc$balance), "PHP\n")
}

# for withdrawing money from the account
withdrawMoney <- function() {
  if (userAcc$name == "N/A") {
    cat("\nPlease register an account first (Option 1).\n")
    return()
  }

  cat("\n## Withdraw Amount\n")
  cat("Account Name:", userAcc$name, "\n")
  cat("Current Balance:", sprintf("%.2f", userAcc$balance), "PHP\n")

  currs <- names(rates)
  for (i in 1:length(currs)) {
    cat("[", i, "] ", currs[i], "\n", sep = "")
  }

  currChoice <- as.integer(readline("Select currency to withdraw: "))
  if (is.na(currChoice) || currChoice < 1 || currChoice > length(currs)) {
    cat("Invalid currency selection.\n")
    return()
  }

  curr <- currs[currChoice]
  amt <- as.numeric(readline(paste("Withdraw Amount (", curr, "): ", sep = "")))
  if (is.na(amt) || amt <= 0) {
    cat("Invalid withdrawal amount.\n")
    return()
  }

  # converts the withdrawal amount to PHP
  if (curr != "PHP") {
    amtPHP <- amt * rates[[curr]]
    cat("Converted Amount in PHP:", sprintf("%.2f", amtPHP), "\n")
  } else {
    amtPHP <- amt
  }

  # checks if user has enough balance
  if (amtPHP > userAcc$balance) {
    cat("Insufficient funds.\n")
    return()
  }

  # updates the balance after withdrawal
  userAcc$balance <<- userAcc$balance - amtPHP
  cat("Updated Balance:", sprintf("%.2f", userAcc$balance), "PHP\n")
}

# lets the user update or record new exchange rates
recordRate <- function() {
  cat("\n## Record Exchange Rate\n")
  currs <- names(rates)
  
  for (i in 2:length(currs)) {
    cat("[", i-1, "] ", currs[i], " (", currs[i], ")\n", sep = "")
  }
  
  opt <- as.integer(readline("Select Foreign Currency: "))
  if (is.na(opt) || opt < 1 || opt >= length(currs)) {
    cat("Invalid selection.\n")
    return()
  }
  
  curr <- currs[opt + 1]
  val <- as.numeric(readline(paste("Enter Exchange Rate (1", curr, "to PHP): ")))
  if (is.na(val) || val <= 0) {
    cat("Invalid rate.\n")
    return()
  }
  
  # updates the rate for that specific currency
  rates[[curr]] <<- val
  cat(curr, "exchange rate recorded as", sprintf("%.4f", val), "PHP.\n")
}

# used for converting between any two currencies
convertCurrency <- function() {
  cat("\n## Foreign Currency Exchange\n")
  
  # displays the current rates
  cat("\nCurrent Exchange Rates (Base: PHP):\n")
  cat("----------------------------------\n")
  for (curr in names(rates)) {
    cat(curr, ": ", rates[[curr]], " PHP\n", sep = "")
  }

  currs <- names(rates)

  # simple function just to show currency options
  showOptions <- function(title) {
    cat("\n", title, "Options:\n", sep = " ")
    for (i in 1:length(currs)) {
      cat("[", i, "] ", currs[i], "\n", sep = "")
    }
  }

  showOptions("Source Currency")
  src <- as.integer(readline("Source Currency Selection: "))
  if (is.na(src) || src < 1 || src > length(currs)) {
    cat("Invalid source currency selection.\n")
    return()
  }

  from <- currs[src]
  amount <- as.numeric(readline(paste("Source Amount (", from, "): ")))
  if (is.na(amount) || amount <= 0) {
    cat("Invalid source amount.\n")
    return()
  }

  showOptions("Exchanged Currency")
  tgt <- as.integer(readline("Exchange Currency Selection: "))
  if (is.na(tgt) || tgt < 1 || tgt > length(currs)) {
    cat("Invalid exchange currency selection.\n")
    return()
  }

  to <- currs[tgt]

  # converts from the source currency to PHP first
  if (from == "PHP") {
    phpVal <- amount
  } else {
    phpVal <- amount * rates[[from]]
  }

  # then converts from PHP to the target currency
  if (to == "PHP") {
    finalAmt <- phpVal
  } else {
    finalAmt <- phpVal / rates[[to]]
  }

  cat("\nExchange Amount (", to, "): ", sprintf("%.2f", finalAmt), "\n", sep = "")
}

# shows how much interest the account earns in a given number of days
showInterest <- function() {
  if (userAcc$name == "N/A") {
    cat("\nPlease register an account first (Option 1).\n")
    return()
  }

  cat("\n## Show Interest Amount\n")
  cat("Account Name:", userAcc$name, "\n")
  cat("Current Balance:", sprintf("%.2f", userAcc$balance), "PHP\n")
  rate <- 0.05
  cat("Interest Rate:", rate * 100, "%\n")

  # asks how many days to calculate interest for
  days <- as.integer(readline("Total Number of Days: "))
  if (is.na(days) || days <= 0) {
    cat("Invalid number of days.\n")
    return()
  }

  dailyRate <- rate / 365
  bal <- userAcc$balance

  cat("\nDay | Interest | Balance\n")
  cat("----|----------|---------\n")

  # calculates daily interest and shows balance growth
  for (d in 1:days) {
    interest <- bal * dailyRate
    bal <- bal + interest
    cat(sprintf("%-3d | %-8.2f | %-8.2f\n", d, interest, bal))
  }
}

# the main menu where the user picks what to do
mainMenu <- function() {
  repeat {
    cat("\n==================================\n")
    cat("  BANKING & CURRENCY APPLICATION\n")
    cat("==================================\n")
    cat("Select Transaction:\n")
    cat("[1] Register Account Name\n")
    cat("[2] Deposit Amount\n")
    cat("[3] Withdraw Amount\n")
    cat("[4] Currency Exchange\n")
    cat("[5] Record Exchange Rates\n")
    cat("[6] Show Interest Amount\n")
    cat("[0] Exit\n")

    # asks user to choose an option
    choice <- as.integer(readline("Enter choice: "))
    if (is.na(choice)) {
      cat("Invalid input. Please enter a number.\n")
      next
    }

    # executes the selected option
    if (choice == 1) registerAcc()
    else if (choice == 2) depositMoney()
    else if (choice == 3) withdrawMoney()
    else if (choice == 4) convertCurrency()
    else if (choice == 5) recordRate()
    else if (choice == 6) showInterest()
    else if (choice == 0) {
      cat("Exiting application.\n")
      break
    } else {
      cat("Invalid choice. Please select a valid option (0-6).\n")
    }

    # asks if user wants to go back to the main menu
    if (choice != 0) {
      back <- tolower(readline("Back to the Main Menu (Yes/No)?: "))
      if (back == "yes") {
        next
      } else if (back == "no") {
        cat("Exiting application.\n")
        break
      } else {
        cat("Invalid input. Returning to Main Menu.\n")
      }
    }
  }
}

mainMenu()
