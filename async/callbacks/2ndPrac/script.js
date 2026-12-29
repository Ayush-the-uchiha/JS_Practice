
const calculate = (num1, num2, callback) => {
    const result = num1 + num2;
    callback(num1, num2, result);
    console.log("end of calculation...");
}

const message = (a,b, result)=>{
    console.log(`The result of ${a} and ${b}: ${result}`)
}

calculate(46,10,message)