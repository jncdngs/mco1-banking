import java.util.Scanner
import kotlin.math.round

data class Account(val name: String, var balance: Double = 0.0, var currency: String = "PHP")

class BankingApp{
    private val scanner = Scanner(System.`in`)
    private var account: Account? = null
    private val interestRate = 0.05
    private var running = true
    private val exchangeRates = mutableMapOf<Int, Double>(
        1 to 1.0
    )

    fun start() {
        print("Account Name: ")
        val name = scanner.nextLine()
        account = Account(name)
        println("Account successfully registered")
        while(running){
            println("\nSelect Transaction")
            println("[1] Deposit Amount")
            println("[2] Withdraw Amount")
            println("[3] Currency Exchange")
            println("[4] Record Exchange Rates")
            println("[5] Show Interest Amount")
            println("[0] Exit")

            when (scanner.nextLine()){
                "1" -> deposit()
                "2" -> withdraw()
                "3" -> currencyExchange()
                "4" -> recordExchangeRates()
                "5" -> showInterest()
                "0" -> {
                    println("The Kotlin Banking App has been closed.")
                    running = false
                }
                else -> println("Invalid option. Please choose among the valid choices")
            }
        }
    }

    private fun deposit(){
        if(account == null){
            println("No account has been registered yet. Please register an account first.")
            return
        }

        println("\nDeposit Amount")
        println("Account Name: ${account!!.name}")
        println("Current Balance: %.2f".format(account!!.balance))
        println("Currency: ${account!!.currency}")

        println("\n[1] PHP")
        println("[2] USD")
        println("[3] JPY")
        println("[4] GBP")
        println("[5] EUR")
        println("[6] CNY")
        println("Select currency to deposit: ")
        val choice = scanner.nextLine().toInt()
        if(exchangeRates[choice] == null){
            println("No exchange rates available. Please record the exchange rate of the selected currency.")
            return
        }
        if(choice !in 1..6){
            println("The currency chosen is not one of the options. Please choose a valid option.")
            return
        }
        println("Deposit Amount: ")
        val amount = scanner.nextLine().toDouble()

        if(amount <= 0){
            println("Invalid amount. Please enter a valid amount.")
            return
        }

        val toPHP = amount * exchangeRates[choice]!!

        if(choice != 1) {
            println("Converted Amount in PHP: %.2f".format(toPHP))
        }

        account!!.balance += toPHP

        println("Updated Balance: %.2f".format(account!!.balance))

        println("\nBack to the Main Menu (Y/N)")
        when (scanner.nextLine().trim().lowercase()) {
            "y" -> return
            "n" -> {
                println("The Kotlin Banking App has been closed.")
                running = false
            }
        }
    }

    private fun withdraw(){
        if (account == null){
            println("No account has been registered yet. Please register an account first.")
            return
        }

        println("\nWithdraw Amount")
        println("Account Name: ${account!!.name}")
        println("Current Balance: %.2f".format(account!!.balance))
        println("Currency: ${account!!.currency}")

        println("\n[1] PHP")
        println("[2] USD")
        println("[3] JPY")
        println("[4] GBP")
        println("[5] EUR")
        println("[6] CNY")
        println("Select currency to withdraw: ")
        val choice = scanner.nextLine().toInt()

        if(exchangeRates[choice] == null){
            println("No exchange rates available. Please record the exchange rate of the selected currency.")
            return
        }
        if(choice !in 1..6){
            println("The currency chosen is not one of the options. Please choose a valid option.")
            return
        }

        println("\nWithdraw Amount: ")
        val amountInput = scanner.nextLine()
        val amount = amountInput.toDouble()

        if(amount <= 0){
            println("Invalid amount. Please enter a valid amount.")
            return
        }
        else if(amount > account!!.balance){
            println("Insufficient funds to withdraw.")
        }
        else if(choice == 1){
            account!!.balance -= amount
            println("Withdrawn Amount: %.2f".format(amount))
            println("Updated Balance: %.2f".format(account!!.balance))
        }
        else{
            val toFOR = amount * exchangeRates[choice]!!
            account!!.balance -= toFOR
            println("Withdrawn Amount: %.2f".format(toFOR))
            println("Updated Balance: %.2f".format(account!!.balance))
        }
        println("\nBack to the Main Menu (Y/N)")
        when (scanner.nextLine().trim().lowercase()) {
            "y" -> return
            "n" -> {
                println("The Kotlin Banking App has been closed.")
                running = false
            }
        }
    }

    private fun currencyExchange(){
        println("\nForeign Currency Exchange")
        println("Source Currency Option: ")
        println("[1] Philippine Peso (PHP)")
        println("[2] United States Dollar (USD)")
        println("[3] Japanese Yen (JPY)")
        println("[4] British Pound Sterling (GBP)")
        println("[5] Euro (EUR)")
        println("[6] Chinese Yuan Renminbi (CNY)")
        println("\nSource Currency: ")
        val source = scanner.nextLine().toInt()
        if(exchangeRates[source] == null){
            println("No exchange rates available. Please record the exchange rate of the selected currency.")
            return
        }
        println("Source Amount: ")
        val amount = scanner.nextLine().toDouble()
        if(amount <= 0){
            println("Invalid amount. Please enter a valid amount.")
        }

        println("\nExchanged Currency Options: ")
        println("[1] Philippine Peso (PHP)")
        println("[2] United States Dollar (USD)")
        println("[3] Japanese Yen (JPY)")
        println("[4] British Pound Sterling (GBP)")
        println("[5] Euro (EUR)")
        println("[6] Chinese Yuan Renminbi (CNY)")
        println("\nExchange Currency: ")
        val exchange = scanner.nextLine().toInt()
        if(exchange <= 0){
            println("No exchange rates available.")
            return
        }

        val toPHP = amount * exchangeRates[source]!!
        val toFOR = toPHP / exchangeRates[exchange]!!

        println("%.2f".format(toFOR))
    }

    private fun recordExchangeRates(){
        println("\nRecord Exchange Rate")
        println("[1] Philippine Peso (PHP)")
        println("[2] United States Dollar (USD)")
        println("[3] Japanese Yen (JPY)")
        println("[4] British Pound Sterling (GBP)")
        println("[5] Euro (EUR)")
        println("[6] Chinese Yuan Renminbi (CNY)")

        print("\nSelect Foreign Currency: ")
        val choice = scanner.nextLine().toInt()

        if(choice !in 1..6){
            println("Invalid option. Please enter a valid option.")
            return
        }

        if(choice == 1){
            println("PHP is the base currency and is automatically set to 1.00.")
        }

        print("Exchange Rate: ")
        val rate = scanner.nextLine().toDouble()

        if(rate <= 0){
            println("Invalid exchange rate.")
            return
        }

        exchangeRates[choice] = rate
        println("Exchange rate has successfully been recorded for option [$choice].")

        println("\nBack to the Main Menu (Y/N)")
        when (scanner.nextLine().trim().lowercase()) {
            "y" -> return
            "n" -> {
                println("The Kotlin Banking App has been closed.")
                running = false
            }
        }
    }

    private fun showInterest(){
        println("\nShow Interest Amount")
        println("Account Name: ${account!!.name}")
        println("Current Balance: %.2f".format(account!!.balance))
        println("Currency: ${account!!.currency}")
        println("Interest Rate: 5%")

        println("\nTotal Number of Days: ")
        val days = scanner.nextLine().toInt()

        if(days !in 1..30){
            println("Invalid number of days. Please input a positive number equal to or under 30 days.")
        }

        println("\n%-5s | %-8s | %-8s".format("Day", "Interest", "Balance"))
        for (i in 1..days) {
            val interest = round(((account!!.balance * 0.05) / 365.0) * 100.0) / 100.0
            account!!.balance += interest
            println("%-5d | %-8.2f | %-8.2f".format(i, interest, account!!.balance))
        }
    }
}

fun main(){
    val app = BankingApp()
    app.start()
}
