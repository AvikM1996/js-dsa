const { performance } = require("perf_hooks");


function selectionSort(data) {
    const startMem = process.memoryUsage().heapUsed; // memory before
    const start = performance.now();
    for (let i = 0; i < data.length; i++) {
        for (let j = i + 1; j < data.length; j++) {
            // console.log(`Pass ${j + 1}:`,data[j])
            if (data[i] > data[j]) {
                let temp = data[i]
                data[i] = data[j]
                data[j] = temp
            }
        }
        // console.log(`Pass ${i + 1}:`, data);
    }
    const end = performance.now(); // time after
    const endMem = process.memoryUsage().heapUsed; // memory after

    console.log(`\n✅ Time taken: ${(end - start).toFixed(4)} ms`);
    console.log(`✅ Memory used: ${(endMem - startMem) / 1024} KB`);
    return data
}
let data = [13, 20, 11, 4, 5, 10]
console.log(selectionSort(data))

function selectionSort1(data) {
    const startMem = process.memoryUsage().heapUsed; // memory before
    const start = performance.now();
    for (let i = 0; i < data.length - 1; i++) {
        let midIndex = i
        for (let j = i + 1; j < data.length; j++) {
            // console.log(`Pass ${j + 1}:`,data[j])
            if (data[j] < data[midIndex]) {
                midIndex = j
            }
        }
        let temp = data[i]
        data[i] = data[midIndex]
        data[midIndex] = temp
        // console.log(`Pass ${i + 1}:`, data);
    }
    const end = performance.now(); // time after
    const endMem = process.memoryUsage().heapUsed; // memory after

    console.log(`\n✅ Time taken: ${(end - start).toFixed(4)} ms`);
    console.log(`✅ Memory used: ${(endMem - startMem) / 1024} KB`);
    return data
}

let data1 = [13, 20, 11, 4, 5, 10]
console.log(selectionSort1(data1))