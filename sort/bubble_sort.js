const { performance } = require("perf_hooks");
// this is my code----------


// function bubbleSort(arr) {
//     for (let i = 0; i < arr.length - 1; i++) {
//         for (let j = 0; j < arr.length - i - 1; j++) {
//             if (arr[j] > arr[j + 1]) {
//                 let temp = arr[j]
//                 arr[j] = arr[j + 1]
//                 arr[j + 1] = temp
//             }
//         }
//     }
//     return arr
// }
//---------------------o(n^2)
function bubbleSort(arr) {
    const startMem = process.memoryUsage().heapUsed; // memory before
    const start = performance.now();
    for (let i = 0; i < arr.length - 1; i++) {
        // console.log(`\nPass ${i + 1}:`);
        for (let j = 0; j < arr.length - i - 1; j++) {
            // console.log(` Compare arr[${j}] = ${arr[j]} and arr[${j + 1}] = ${arr[j + 1]}`);
            if (arr[j] > arr[j + 1]) {
                // console.log(`  Swap → ${arr[j]} <-> ${arr[j + 1]}`);
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                // console.log(`  Array now: [${arr.join(", ")}]`);
            }
        }
    }
    const end = performance.now(); // time after
    const endMem = process.memoryUsage().heapUsed; // memory after

    console.log(`\n✅ Time taken: ${(end - start).toFixed(4)} ms`);
    console.log(`✅ Memory used: ${(endMem - startMem) / 1024} KB`);
    return arr;
}
let data = [13, 20, 11, 4, 5, 10]
console.log(bubbleSort(data))

//---------------------------o(n)---------------------

function bubbleSort1(num) {
    const startMem = process.memoryUsage().heapUsed; // memory before
    const start = performance.now();
    for (let i = 0; i < num.length - 1; i++) {
        // console.log(`\n🔹 Pass ${i + 1} start: [${num.join(", ")}]`);
        let swapped = false
        for (let j = 0; j < num.length - i - 1; j++) {
            // console.log(`   Compare num[${j}] = ${num[j]} and num[${j + 1}] = ${num[j + 1]}`);
            if (num[j] > num[j + 1]) {
                // console.log(`   Swap → ${num[j]} <-> ${num[j + 1]}`);
                let temp = num[j]
                num[j] = num[j + 1]
                num[j + 1] = temp
                swapped = true
                // console.log(`   Array now: [${num.join(", ")}]`);
            }
        }
        if (!swapped) {
            // console.log("Array already sorted, breaking early ✅");
            break;
        }
        // console.log(`🔹 Pass ${i + 1} end: [${num.join(", ")}]`);
    }
    const end = performance.now(); // time after
    const endMem = process.memoryUsage().heapUsed; // memory after

    console.log(`\n✅ Time taken: ${(end - start).toFixed(4)} ms`);
    console.log(`✅ Memory used: ${(endMem - startMem) / 1024} KB`);
    return num
}
let data1 = [13, 20, 11, 4, 5, 10]
console.log(bubbleSort1(data1))
