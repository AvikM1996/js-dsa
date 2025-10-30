// brute force
function twoSumBruteForce(num,target) {
    for (let i = 0; i < num.length; i++) {
        for (let j = i+1; j < num.length; j++) {
            if (num[i] + num[j] == target) {    
                console.log(`Found pair: ${num[i]} + ${num[j]} = ${target}`)
                return [i,j]
            }
        }
    }
    return null

}

let data = twoSumBruteForce([13, 20, 11, 4, 5],33)
console.log(data)

// Better (Hashing) → O(n)

function twoSumHash(num,terget) {
    let hash={}
    for(let i=0;i<num.length;i++){        
        let  data=terget-num[i]
        if(hash[data] !==undefined){
            return(hash[data],i)
        }
        hash[num[i]] = i
    }
    console.log(hash)

    return null
}

console.log(twoSumHash([13, 20, 11, 4, 5],31))

