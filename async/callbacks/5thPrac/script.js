// Question 7: Pizza delivery
// Create a function called orderPizza().

// Requirements:
// - Accept a callback.
// - Print "Your pizza is being prepared.".
// - After 4 seconds, execute the callback.
// - Callback should print "Pizza delivered!".
// Outside the function, print "Watching a movie...".

const orderPizza = (callback) => {
    console.log("Your pizza is being prepared.");

    setTimeout(() => {
        callback();
    }, 4000);

    console.log("Watching a movie...");
}

const message = () => {
    document.querySelector("h1").innerText = "Pizza delivered!";
}

// calling the orderpizza
orderPizza(message)