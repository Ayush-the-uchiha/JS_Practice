// Question 8: Countdown
// Create a function called startCountdown().

// Requirements:
// - Use setTimeout().
// - Print "3" after 1 second.
// - Print "2" after another second.
// - Print "1" after another second.
// - Finally print "Happy New Year!".
// Hint: You can use nested setTimeout() calls.

/* -------------------------------------------------------------------------------------------------------------- */

// setTimeout(() => {
//     let count = 3;
//     document.querySelector("h1").innerText = count;
//     setTimeout((count) => {
//         document.querySelector("h1").innerText = count--;
//     }, 1000);

//     document.querySelector("h1").innerText = "Happy New Year"
// }, 3000);


document.querySelector("h1").innerText = 3;

const startCountdown = (callback, greetCallback) => {
    let count = 3;

    let counterX = setInterval(() => {
        callback(--count)
        if(count < 1){
            clearInterval(counterX);
            greetCallback();
        }
    }, 1000);

}

const greet = () => {
    document.querySelector("h1").innerText = "Happy New Year!";
}

const counter = (count) => {
    document.querySelector("h1").innerText = count;
}

startCountdown(counter, greet)