function hasDuplicate(nums){
    let count={}

    for( let ch of nums){

        if(count[ch]){
            return true
        }
        count[ch] = 1
    }
    return false
}

console.log(hasDuplicate([1,2,4,3]))