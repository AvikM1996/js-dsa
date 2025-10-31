// Example 1:
// Input: N1 = 9, N2 = 12
// Output: 3
// Explanation:Factors of 9: 1, 3 and 9
// Factors of 12: 1, 2, 3, 4, 6, 12
// Common Factors: 1, 3 out of which 3 is the greatest hence it is the GCD.


function gcd(n1,n2){
    let gcd=1
    for(let j=0;j<=Math.min(n1,n2);j++){
        if(n1%j==0 && n2%j==0 ){
            gcd=j
        }
    }

    console.log(gcd)

}

gcd(20,40)