// function sum(a, b) {
//     const sumValue = a + b;
//     return sumValue;
// }
// const value = sum(1, 2);
// console.log(value);

// function sum (num1, num2, fnToCall ){
//     let result = num1 + num2;
//    fnToCall(result);

// }
// function displayResult(data){
//     console.log("Result of the sum is : "+ data);

// }
// function displayResultPassive(data){
//     console.log("sums's result is : "+ data);
// }
// const ans = sum(1,2, displayResult);

function calculateArithmatic(a, b, arithmaticFinalFunction) {
    const ans = arithmaticFinalFunction(a, b);
    return ans;
}

function sum(a, b) {
    return a + b;
}

function sub(a, b) {
    return a - b;
}

const value = calculateArithmatic(1, 2, sum);
console.log(value);

