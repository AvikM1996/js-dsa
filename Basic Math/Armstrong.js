function armstrong(num) {
    let original = num
    let count = 0
    while (num > 0) {
        num = Math.floor(num / 10)
        count++
    }
    // console.log(count)
    num = original
    let sum = 0
    while (num > 0) {
        let ld = num % 10
        sum += Math.pow(ld, count)
        num = Math.floor(num / 10);
    }
    // console.log(sum)
    // console.log(original)
    return sum === original ? true : false
}
console.log(armstrong(154))
