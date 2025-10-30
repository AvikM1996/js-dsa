function match(ele) {
    let data = ele.split('')
    console.log(data)

    if (data.length >= 8) {
        if (true) {
            let hasSpecial = false;
            let hasNumber = false
            let hasUpper = false
            let hasLower = false

            const sc = ['!', '@', '#', '$', '%', '^', '&', '*']
            const num = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']

            for (let i = 0; i < data.length; i++) {
                let cha = data[i]

                if (sc.includes(cha)) {
                    hasSpecial = true;
                } else if (num.includes(cha)) {
                    hasNumber = true
                }
                else if (cha >= 'A' && cha <= 'Z') {
                    hasUpper = true
                }
                else if (cha >= 'a' && cha <= 'z') {
                    hasLower = true
                }
            }


            if (!hasSpecial) {
                console.log('Special character not found')
            }

            if (!hasNumber) {
                console.log('Number not found')
            }

            if (!hasUpper) {
                console.log('Upper case not found')
            }

            if (!hasLower) {
                console.log('Lower case not found')
            }
        }
    } else {
        console.log('Invalid character length')
    }

}

match("Password@1")