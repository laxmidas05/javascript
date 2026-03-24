// let i = 1;
// while (i<=10) {
//     console.log(i)
//     i++;
// }

let i = 1;
while (i<=5) {
    let j = 1;
    let row= ""
    while (j<=i) {
        row += j+" "
        j++
    }
    console.log(row);
    i++
}
