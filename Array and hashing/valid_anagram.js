function string(str1, str2) {
    if (str1.length != str2.length) return false


    let flag = false;
    for (let i = 0; i < str1.length; i++) {
        flag = false
        for (let j = 0; j < str2.length; j++) {
            if (str1[i] === str2[j]) {
                flag = true;
                break;
            }
        }
        if (!flag) break;
        
    }

    return flag;
}

function string(str1, str2) {
    if (str1.length != str2.length) return false
    
    let count={}
    
    for( let ch of str1){
        count[ch]=(count[ch] || 0)+1
    }
    for(let ch of str2){
        if(!count[ch]) return false
        count[ch]--
    }
    return true
}

console.log(string("dad", "add"))