// Given an integer array nums, return an array output where output[i] is the product of all elements in nums except for nums[i].
// Each product is guaranteed to fit within a 32-bit integer.
// Solve this in O(n) time complexity without using the division operation.
// Example 1:
// Input: nums = [1, 3, 5, 7]
// Output: [105, 35, 21, 15]
// Example 2:
// Input: nums = [2, 4, 6, 8]
// Output: [192, 96, 64, 48]

// Brute force

// function productArrayExceptSelf(arr) {
//     let temp = []
//     for (let i = 0; i < arr.length; i++) {
//         let product = 1
//         for (let j = 0; j < arr.length; j++) {
//             if (i != j) {
//                 product *= arr[j]
//             }
//         }
//         temp.push(product)
//     }
//     return temp
// }

// console.log(productArrayExceptSelf([2, 4, 6, 8]))

//optimal way

function productArrayExceptSelf(arr) {
    let n = arr.length
    let prefix = 1
    let output = []
    let suffix=1

    for (let i = 0; i < n; i++) {
        output[i] = prefix
        // console.log(`Prefix loop [i=${i}]: output=${output}, prefix=${prefix}`)
        prefix *= arr[i]
    }

     for (let j = n-1; j >= 0; j--) {
        output[j] *= suffix
        // console.log(`Suffix loop [j=${j}]: output=${output}, suffix=${suffix}`)
        suffix *= arr[j]
    }
    return output
}

console.log(productArrayExceptSelf([2, 4, 6, 8]))



