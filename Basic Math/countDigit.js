//    Example 1:
// Input: N = 12345

// Output: 5

// Explanation:  The number 12345 has 5 digits.

// Brute force
// function coutDigit(num){
//     let count=0
//     while(num>0){
//         num=Math.floor(num/10)
//         count ++
//     }
//     return count
// }

// function main(number){
//     let digit=coutDigit(number)
//     console.log(digit)
// }
// main(12345)

//optimal way
function coutDigit(num){
    let count=0
    while(num>0){
        num=Math.floor(Math.log10(num) + 1)
        count ++
    }
    return count
}

function main(number){
    let digit=coutDigit(number)
    console.log(digit)
}
main(12345)
