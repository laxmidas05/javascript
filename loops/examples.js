// let  a = 1634;
// let s = a.toString().length
// let ans = 0;
// let x = a;
// while (a>0) {
//     let d = a % 10
    
//      ans +=  d ** s
//      a = parseInt(a / 10)
// }
// if (x==ans) {
//     console.log(true)
// } else {
//     console.log(false)
// }

// let num = 9;
// let square = num ** 2; //81
// let sum = 0;
// while (square > 0) {
//     let digit = square % 10;
//     sum += digit;
//     square = Math.floor(square / 10);
// }
// if (sum === num) {
//     console.log("Neon Number");
// } else {
//     console.log("Not Neon");
// }
let num = 6;
let i = 1;
let sum = 0;

while (i < num) {
    if (num % i === 0) {
        sum += i;
    }
    i++;
}

if (sum === num) {
    console.log("Perfect Number");
} else {
    console.log("Not Perfect");
}