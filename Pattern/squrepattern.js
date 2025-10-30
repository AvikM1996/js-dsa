// * * * *
// * * * *
// * * * *
// * * * *

//O(n^2)
function squrePattern(num) {
    // let pattern = ''
    for (let i = 0; i < num; i++) {
        let row = ' '
        for (let j = 0; j < num; j++) {
            row += '* '
        }
        // pattern += row + '\n'
        console.log(row)
    }
    // return pattern
}

// squrePattern(3)

// O(n) it's work only * pattern

function squrePattern(num) {
    let row = ' '
    for (let i = 0; i < num; i++) {
        row +='* '
    }
    for(let j=0;j<num;j++){
        console.log(row)
    }
}

// squrePattern(3)

