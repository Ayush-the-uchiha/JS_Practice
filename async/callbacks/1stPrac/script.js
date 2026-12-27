function greet(yo) {
    if (yo >= 4) {
        setTimeout(() => {
            console.log("Hello, welcome!");
            document.body.innerHTML += "<h1>Hello, welcome!</h1>";
        }, 1000);
    } else {
        console.log("Nope");
    }
}

function processGreeting(num, callback) {
    callback(num);
}

