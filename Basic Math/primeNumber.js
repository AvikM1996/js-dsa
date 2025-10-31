// Check if a number is prime or not
// Brute Force Approach
// function primeNum(num) {
//     let flag = false
//     let count = 0
//     for (let i = 1; i <= num; i++) {
//         if (num % i == 0) {
//             count=count+1
//         }
//     }
//     if (count === 2) {
//         flag =true
//     } else {
//         flag =false
//     }
//     return flag ? "it's prime number" : "It's not a prime number"
// }

// console.log(primeNum(39))

// Optimal Approach

function primeNum(num) {
    let flag = false
    let count = 0
    for (let i = 1; i * i <= num; i++) {
        if (num % i == 0) {
            count = count + 1
            if (i != num / i) {
                count = count + 1
            }
        }
    }
    if (count === 2) {
        flag = true
    } else {
        flag = false
    }
    return flag ? "it's prime number" : "It's not a prime number"
}

console.log(primeNum(23))