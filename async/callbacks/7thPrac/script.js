// Objective: Learn how to manage multiple asynchronous operations.
// Question 9: User registration
// Create a function called registerUser().

// Requirements:
// 1. Print "Registering user...".
// 2. Wait 2 seconds.
// 3. Execute a callback.
// 4. Callback prints "User registered successfully!".
// 5. After calling registerUser(), immediately print "Welcome to our website!".

const registerUser = (callback) => {
    console.log("Registering user...");

    setTimeout(() => {
        callback();
    }, 2000);
}

const msg = ()=> {
    document.querySelector("h1").innerText = "User registered successfully!";
    console.log("User registered successfully!")
}

registerUser(msg);
console.log("Welcome to user website..");   