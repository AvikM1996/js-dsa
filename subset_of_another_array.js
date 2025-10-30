
function subsetArray(arr1, arr2) {
    for (let i = 0; i < arr2.length; i++) {
        console.log(`Existing Element ${arr2[i]}`)
        let found = false
        for (let j = 0; j < arr1.length; j++) {
            if (arr1[j] === arr2[i]) {
                found = true
                break
            }
        }
        if (!found) {
            return false
        }
    }
    return true

}

console.log(subsetArray([11, 1, 13, 21, 3, 7, 4,8], [11, 1, 3, 4,8]))

function subsetArray(arr1, arr2) {
    let matchCount = 0
    let temp=[]
    for (let i = 0; i < arr2.length; i++) {
        // console.log(`Existing Element ${arr2[i]}`)
        let found = false
        for (let j = 0; j < arr1.length; j++) {
            if (arr1[j] === arr2[i]) {
                found = true
                temp[temp.length]=arr1[j]
                matchCount++
                break
            }
        }
        if (!found) {
            return { isSubSet: false, matchCount,temp }
        }
    }
    return { isSubSet: true, matchCount,temp }

}