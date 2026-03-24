// let a = 5;
// let s = "";
// for (let i = a; i >= 1; i--) {
//     for (let j = i; j >= 1; j--) {
//         s += j + " "
//     }
//     s += "\n"
// }
// console.log(s)

// let a = 25;
// let s = "";
// for (let i = 1; i <=a; i++) {
//     for (let j = 1;
//          j <=i; j++) {
//         s += j + " "
//     }
//     s += "\n"
// }
// console.log(s);
// let a = 5;
// let s = ""

// for (let i = 1; i <= a; i++) {
//     for (let j = i; j >= 1; j--) {
//         s += j +" "
//     }
//     s += "\n"
// }
// console.log(s);


// let a = 5;
// let s = ""

// for (let i = 1; i <= a; i++) {
//     for (let j = 1; j <= a; j++) {
//         if (j % 2 == 0) {
//             s += 1 + " "
//         } else {

//             s += 0 + " "
//         }
//     }
//     s += "\n"
// }
// console.log(s);

// let a = 5;
// let s = ""
// for (let i = 1; i <= a; i++) {
//     for (let j = 1; j <= a; j++) {
//         if ((j + i) % 2 == 0) {
//             s += 0 + " "
//         } else {
//             s += 1 + " "

//         }
//     }
//     s += "\n"
// }
// console.log(s);

let a = 5;
let s = ""
for (let i = 1; i <= a; i++) {
    for (let j = 97; j <= 101; j++) {
        s += String.fromCharCode(j) + " "
    }
    s += "\n"
}
console.log(s);