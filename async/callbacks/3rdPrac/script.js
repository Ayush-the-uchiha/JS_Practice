// Objective: Understand setTimeout() and delayed callback execution.

// Create a function called greetUser().
// Requirements:
// - Print "Please wait..." immediately.
// - After 2 seconds, execute a callback.
// - The callback should print "Welcome user!".

const greetUser = (callback) => {
    console.log("Please wait...");
    setTimeout(() => {
        callback();
    }, 3000);
}

const welcomeGuys = () => {
    console.log("Welcome user!")
    let h1 = document.createElement("h1");
    h1.innerText = "Welcme user!";
    document.body.append(h1)
}

greetUser(welcomeGuys)