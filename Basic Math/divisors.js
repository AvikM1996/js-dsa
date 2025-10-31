// Input: N = 36
// Output: [1, 2, 3, 4, 6, 9, 12, 18, 36]  
// Explanation: The divisors of 36 are 1, 2, 3, 4, 6, 9, 12, 18, 36.
// Brute Force Approach

// function divisor(num){
//     let output=[]
//     for(let i=1;i<=num;i++){
//         if(num%i==0){
//             output.push(i)
//         }
//     }
//     return output
// }
// const N=36
// const sol=divisor(N)

// console.log("Divisors of ",N,":",sol.join(","))

// optimal Approach

function divisor(num) {
    let output = []
    for (let i = 1; i * i <= num; i++) {
        if (num % i == 0) {
            output.push(i)
            console.log(`→ Added divisor: ${i}`)
            if (i != num / i) {
                output.push(num / i)
                console.log(`→ Added pair divisor: ${num / i}`)
            }

        } else {
            console.log(`❌ ${i} does NOT divide ${num}`)
        }
    }
    let sort=output.sort((a,b)=>a-b)
    return sort
}
const N = 45
const sol = divisor(N)

console.log("Divisors of ", N, ":", sol.join(","))