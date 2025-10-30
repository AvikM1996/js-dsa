// *
// * *
// * * *
// O(n^2)
// function righttrianglePatter(num){
//      for (let i = 0; i < num; i++) {
//         let row = ' '
//         for (let j = 0; j <= i; j++) {
//             row += '* '
//         }
//         console.log(row)
//     }
// }
// righttrianglePatter(3)

// O(n)
// function righttrianglePatter(num) {
//     let row = '* '
//     for (let i = 1; i <= num; i++) {
//         console.log(row)
//         row += '* '
//     }
// }
// righttrianglePatter(3)
// 1
// 1 2
// 1 2 3
// O(n^2)
// function righttrianglePatter(num){
//      for (let i = 1; i <= num; i++) {
//         let row = ' '
//         for (let j = 1; j <= i; j++) {
//             row += j 
//         }
//         console.log(row)
//     }
// }

// 1
// 1 2
// 1 2 3
// // O(n)

// function righttrianglePatter(num){
//     let row = 1
//      for (let i =1; i <= num; i++) {
//         console.log(row)
//         row +=(i+1 )+''
//     }
// }

// 1
// 2 2
// 3 3 3
// O(n^2)
// function righttrianglePatter(num){
//      for (let i = 1; i <= num; i++) {
//         let row = ''
//         for (let j = 1; j <= i; j++) {
//             row += i 
//         }
//         console.log(row)
//     }
// }

// O(n)
// function righttrianglePatter(num) {
//     for (let i = 1; i <= num; i++) {
//         console.log((i + ' ').repeat(i))
//     }
// }
// righttrianglePatter(3)

// 1
// 2 3
// 4 5 6
// O(n^2)
function righttrianglePatter(num) {
    for (let i = 1; i <= num; i++) {
        let str = ``
        
        for (let j = 0; j <i; j++) {
            str = str + String(i + j);

        }
        console.log(str);
    }
}

righttrianglePatter(3)