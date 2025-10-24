/***************************
 * Last names:  Donguines
 * Language:    Rust
 * Paradigm(s): Procedural
 ***************************/

use std::{collections::HashMap, io::{self, Write}};

const INTEREST_RATE: f64 = 0.05;

struct Account {
    name: String,
    bal: f64,
    curr: String,
}

fn main() {
    let mut user: Account = Account {
        name: "NO_NAME_REGISTERED".to_string(),
        bal: 0.0,
        curr: "PHP".to_string(),
    };
    let mut currencies: HashMap<String, f64> = HashMap::new();

    let mut input = String::new();
    let mut menu_opt: u32;

    init_curr(&mut currencies);

    cls();
    reg_acc(&mut user);
    cls();

    loop {
        println!("WELCOME TO RUST ONLINE BANKING!\n");
        println!("[1] Deposit Amount");
        println!("[2] Withdraw Amount");
        println!("[3] Currency Exchange");
        println!("[4] Record Exchange Rates");
        println!("[5] Show Interest Amount");
        println!("[6] Exit\n");
        print!("Select Transaction: ");
        io::stdout().flush().unwrap();

        input.clear();
        io::stdin().read_line(&mut input).expect("Failed to read input!");

        menu_opt = match input.trim().parse() {
            Ok(int) => int,
            Err(_) => {
                cls();
                continue;
            }
        };

        match menu_opt {
            1 => {cls(); deposit(&mut user, &currencies); cls();},
            2 => {cls(); withdraw(&mut user, &currencies); cls();},
            3 => {cls(); curr_exc(&currencies); cls();},
            4 => {cls(); rec_exc_rate(&mut currencies); cls();},
            5 => {cls(); show_interest(&user); cls();},
            6 => {cls(); println!("Thank you for using RUST ONLINE BANKING!\n"); break;},
            _ => {cls(); println!("Please enter a valid option!\n");}
        }
    }
}

fn init_curr(curr: &mut HashMap<String, f64>) {
    curr.insert("USD".to_string(), -1.0);
    curr.insert("JPY".to_string(), -1.0);
    curr.insert("GBP".to_string(), -1.0);
    curr.insert("EUR".to_string(), -1.0);
    curr.insert("CNY".to_string(), -1.0);
}

fn reg_acc(user: &mut Account) {
    let mut input = "".to_string();

    println!("WELCOME TO RUST ONLINE BANKING!\n");

    loop {
        println!("Register Account");
        print!("Account Name: ");
        io::stdout().flush().unwrap();

        input.clear();
        io::stdin().read_line(&mut input).expect("Failed to read input!");

        let trim_name = input.trim();

        if trim_name.is_empty() {
            cls();
            println!("Invalid name!\n");
            continue;
        }

        user.name = trim_name.to_string();
        println!("\nName successfully registered!\n");
        
        break;
    }

    prompt_to_menu()
}

fn deposit(user: &mut Account, currencies: &HashMap<String, f64>) {
    let mut input = String::new();
    let mut curr_opt: u32;
    let curr: String;
    let rate: f64;
    let mut amt = 0.0;

    cls();
    println!("Deposit Amount");
    println!("Account Name:    {}", user.name);
    println!("Current Balance: {:.2}\n", user.bal);

    loop {
        println!("[1] Philippine Peso (PHP)");
        println!("[2] United States Dollar (USD)");
        println!("[3] Japanese Yen (JPY)");
        println!("[4] British Pound Sterling (GBP)");
        println!("[5] Euro (EUR)");
        println!("[6] Chinese Yuan Renminni (CNY)\n");
        print!("Select a Currency: ");
        io::stdout().flush().unwrap();

        input.clear();
        io::stdin().read_line(&mut input).expect("Failed to read input!");

        curr_opt = match input.trim().parse() {
            Ok(int) => int,
            Err(_) => {
                cls();
                continue;
            }
        };

        match curr_opt {
            1 => {
                rate = 1.0;
                curr = "PHP".to_string();
                break;
            },
            2 => {
                rate = *currencies.get("USD").unwrap();
                curr = "USD".to_string();
                break;
            },
            3 => {
                rate = *currencies.get("JPY").unwrap();
                curr = "JPY".to_string();
                break;
            },
            4 => {
                rate = *currencies.get("GBP").unwrap();
                curr = "GBP".to_string();
                break;
            },
            5 => {
                rate = *currencies.get("EUR").unwrap();
                curr = "EUR".to_string();
                break;
            },
            6 => {
                rate = *currencies.get("CNY").unwrap();
                curr = "CNY".to_string();
                break;
            },
            _ => {
                println!("\nPlease enter a valid option!\n");
                continue;
            }
        }
    }

    if rate != -1.0 {
        loop {
            println!("Currency: {curr}\n");
            print!("Deposit Amount: ");
            io::stdout().flush().unwrap();

            input.clear();
            io::stdin().read_line(&mut input).expect("Failed to read input!");
            
            match input.trim().parse::<f64>() {
                Ok(num) if num < 0.0 => {
                    println!("Amount cannot be negative!\n");
                    continue;
                }
                Ok(num) => {
                    amt = num * rate;

                    break;
                }
                Err(_) => {
                    println!("Invalid input!\n");
                    continue;
                }
            }
        }
    }
    else {
        println!("\nThe selected currency has no recorded exchange rate.");
        println!("Please record the exchange rate first.\n");
    }

    user.bal += amt;
    println!("Updated Balance: {:.2}\n", user.bal);

    prompt_to_menu();
    cls();
}

fn withdraw(user: &mut Account, currencies: &HashMap<String, f64>) {
    let mut input: String = String::new();
    let mut curr_opt: u32;
    let curr: String;
    let rate: f64;
    let mut amt = 0.0;

    cls();
    println!("Withdraw Amount");
    println!("Account Name:    {}", user.name);
    println!("Current Balance: {:.2}\n", user.bal);

    loop {
        println!("[1] Philippine Peso (PHP)");
        println!("[2] United States Dollar (USD)");
        println!("[3] Japanese Yen (JPY)");
        println!("[4] British Pound Sterling (GBP)");
        println!("[5] Euro (EUR)");
        println!("[6] Chinese Yuan Renminni (CNY)\n");
        print!("Select a Currency: ");
        io::stdout().flush().unwrap();

        input.clear();
        io::stdin().read_line(&mut input).expect("Failed to read input!");

        curr_opt = match input.trim().parse() {
            Ok(int) => int,
            Err(_) => {
                cls();
                continue;
            }
        };

        match curr_opt {
            1 => {
                rate = 1.0;
                curr = "PHP".to_string();
                break;
            },
            2 => {
                rate = *currencies.get("USD").unwrap();
                curr = "USD".to_string();
                break;
            },
            3 => {
                rate = *currencies.get("JPY").unwrap();
                curr = "JPY".to_string();
                break;
            },
            4 => {
                rate = *currencies.get("GBP").unwrap();
                curr = "GBP".to_string();
                break;
            },
            5 => {
                rate = *currencies.get("EUR").unwrap();
                curr = "EUR".to_string();
                break;
            },
            6 => {
                rate = *currencies.get("CNY").unwrap();
                curr = "CNY".to_string();
                break;
            },
            _ => {println!("\nPlease enter a valid option!\n"); continue;}
        }
    }

    if user.bal > 0.0 {
        if rate != -1.0 {
            loop {
                println!("Currency: {curr}\n");
                print!("Withdraw Amount: ");
                io::stdout().flush().unwrap();

                input.clear();
                io::stdin().read_line(&mut input).expect("Failed to read input!");
                
                match input.trim().parse::<f64>() {
                    Ok(num) if num < 0.0 => {
                        println!("Amount cannot be negative!\n");
                        continue;
                    }
                    Ok(num) if num > user.bal => {
                        println!("Amount cannot be higher than current balance!\n");
                        continue;
                    }
                    Ok(num) => {
                        amt = num * rate;

                        break;
                    }
                    Err(_) => {
                        println!("Invalid input!\n");
                        continue;
                    }
                }
            }
        }
        else {
            println!("\nThe selected currency has no recorded exchange rate.");
            println!("Please record the exchange rate first.\n");
        }

        user.bal -= amt;
        println!("Updated Balance: {:.2}\n", user.bal);
    }
    else {
        println!("Insufficient balance. Cannot withdraw.\n");
    }


    prompt_to_menu();
    cls();
}

fn curr_exc(currencies: &HashMap<String, f64>) {
    let mut input: String = String::new();
    let mut curr_opt: u32;
    let src_rate: f64;
    let exc_rate: f64;
    let src_amt: f64;

    cls();
    println!("Foreign Currency Exchange");

    loop {
        println!("\n[1] Philippine Peso (PHP)");
        println!("[2] United States Dollar (USD)");
        println!("[3] Japanese Yen (JPY)");
        println!("[4] British Pound Sterling (GBP)");
        println!("[5] Euro (EUR)");
        println!("[6] Chinese Yuan Renminni (CNY)\n");
        print!("Select a Source Currency: ");
        io::stdout().flush().unwrap();

        input.clear();
        io::stdin().read_line(&mut input).expect("Failed to read input!");

        curr_opt = match input.trim().parse() {
            Ok(int) => int,
            Err(_) => {
                cls();
                continue;
            }
        };

        match curr_opt {
            1 => {src_rate = 1.0; break;},
            2 => {src_rate = *currencies.get("USD").unwrap(); break;},
            3 => {src_rate = *currencies.get("JPY").unwrap(); break;},
            4 => {src_rate = *currencies.get("GBP").unwrap(); break;},
            5 => {src_rate = *currencies.get("EUR").unwrap(); break;},
            6 => {src_rate = *currencies.get("CNY").unwrap(); break;},
            _ => {
                cls();    
                println!("Please enter a valid option!\n");
                continue;
            }
        }
    }

    if src_rate != -1.0 {
        loop {
            print!("Source Amount: ");
            io::stdout().flush().unwrap();

            input.clear();
            io::stdin().read_line(&mut input).expect("Failed to read input!");
            
            match input.trim().parse::<f64>() {
                Ok(num) if num < 0.0 => {
                    println!("Amount cannot be negative!\n");
                    continue;
                }
                Ok(num) => {
                    src_amt = num * src_rate;
                    break;
                }
                Err(_) => {
                    println!("Invalid input!\n");
                    continue;
                }
            }
        }

            loop {
                println!("\n[1] Philippine Peso (PHP)");
                println!("[2] United States Dollar (USD)");
                println!("[3] Japanese Yen (JPY)");
                println!("[4] British Pound Sterling (GBP)");
                println!("[5] Euro (EUR)");
                println!("[6] Chinese Yuan Renminni (CNY)\n");
                print!("Select an Exchange Currency: ");
                io::stdout().flush().unwrap();

                input.clear();
                io::stdin().read_line(&mut input).expect("Failed to read input!");

                curr_opt = match input.trim().parse() {
                    Ok(int) => int,
                    Err(_) => {
                        cls();
                        continue;
                    }
                };

                match curr_opt {
                    1 => {exc_rate = 1.0; break;},
                    2 => {exc_rate = *currencies.get("USD").unwrap(); break;},
                    3 => {exc_rate = *currencies.get("JPY").unwrap(); break;},
                    4 => {exc_rate = *currencies.get("GBP").unwrap(); break;},
                    5 => {exc_rate = *currencies.get("EUR").unwrap(); break;},
                    6 => {exc_rate = *currencies.get("CNY").unwrap(); break;},
                    _ => {println!("Please enter a valid option!\n"); continue;}
                }
            }

            if exc_rate != -1.0 {
                println!("Exchange Amount: {:.2}\n", src_amt / exc_rate);
            }
            else {
                println!("\nThe selected currency has no recorded exchange rate.");
                println!("Please record the exchange rate first.");
            }
    }
    else {
        println!("\nThe selected currency has no recorded exchange rate.");
        println!("Please record the exchange rate first.");
    }

    prompt_to_menu();
    cls();
}

fn rec_exc_rate(currencies: &mut HashMap<String, f64>) {
    let mut input = String::new();
    let mut curr_opt: u32;
    let key: String;

    cls();
    loop {
        println!("Record Exchange Rate\n");
        println!("[1] Philippine Peso (PHP)");
        println!("[2] United States Dollar (USD)");
        println!("[3] Japanese Yen (JPY)");
        println!("[4] British Pound Sterling (GBP)");
        println!("[5] Euro (EUR)");
        println!("[6] Chinese Yuan Renminni (CNY)\n");
        print!("Select Foreign Currency: ");
        io::stdout().flush().unwrap();

        input.clear();
        io::stdin().read_line(&mut input).expect("Failed to read input!");

        curr_opt = match input.trim().parse() {
            Ok(int) => int,
            Err(_) => {
                cls();
                continue;
            }
        };

        match curr_opt {
            1 => {
                cls();    
                println!("You cannot record the exchange rate of the base currency!\n");
                continue;
            },
            2 => key = "USD".to_string(),
            3 => key = "JPY".to_string(),
            4 => key = "GBP".to_string(),
            5 => key = "EUR".to_string(),
            6 => key = "CNY".to_string(),
            _ => {
                cls();    
                println!("Please enter a valid option!\n");
                continue;
            }
        }
        
        loop {
            print!("Enter exchange Rate: ");
            io::stdout().flush().unwrap();

            input.clear();
            io::stdin().read_line(&mut input).expect("Failed to read input!");
            
            match input.trim().parse::<f64>() {
                Ok(num) if num <= 0.0 => {
                    println!("Amount must be greater than zero!\n");
                    continue;
                }
                Ok(num) => {
                    *currencies.get_mut(&key).unwrap() = num;
                    println!("\nExchange rate saved!");
                    break;
                }
                Err(_) => {
                    println!("Invalid input!\n");
                    continue;
                }
            }
        }
        break;
    }
    
    prompt_to_menu();
    cls();
}

fn show_interest(user: &Account) {
    let mut input = String::new();
    let no_days: u32;

    cls();
    println!("Show Interest Amount\n");
    println!("Account Name:    {}", user.name);
    println!("Current Balance: {:.2}", user.bal);
    println!("Currency:        {}", user.curr);
    println!("Interest Rate:   {}%\n", INTEREST_RATE * 100.0);

    if user.bal > 0.0 {
        loop {
            print!("Total Number of Days: ");
            io::stdout().flush().unwrap();

            input.clear();
            io::stdin().read_line(&mut input).expect("Failed to read input!");
            
            match input.trim().parse::<u32>() {
                Ok(num) => {
                    no_days = num;
                    break;
                }
                _ => {
                    println!("Invalid input!\n");
                    continue;
                }
            }
        }

        println!("\nDay | Interest | Balance");

        let mut interest: f64;
        let mut bal = user.bal;

        for day in 1..=no_days {
            interest = bal * INTEREST_RATE / 365.0;
            interest = (interest * 100.0).round() / 100.0;
            bal += interest;
            
            println!("{day:<4}| {interest:<9.2}| {bal:.2}");
        }

    }
    else {
        println!("Insufficient balance. Cannot compute interest.");
    }
    
    prompt_to_menu();
    cls();
}

fn cls() {
    print!("{esc}[H{esc}[J{esc}[3J", esc = 27 as char);
}

fn prompt_to_menu() {
    let mut input = String::new();

    print!("Press ENTER to go to the Main Menu...");
    io::stdout().flush().unwrap();
    io::stdin().read_line(&mut input).unwrap();
}
