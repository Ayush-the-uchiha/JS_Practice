// Requirements:
// 1. Print "Processing transaction...".
// 2. Wait 2 seconds.
// 3. If the amount is less than or equal to 5000, call the callback with success.
// 4. Otherwise, call the callback with an error.

const withdrawMoney = (amount, callback) => {
    console.log("Processing transaction...");
    let errorMessage = false;

    setTimeout(() => {
        callback(amount)
    }, 2000);
}

const showMessage = (amount) => {
    if(amount > 5000){
       console.log("Amount exceeded the limit.");
    }else{
        console.log("Transcation was Successful.")
    }
}

withdrawMoney(200, showMessage)