function rec(n) {
    if (n == 1) {
        console.log(n)
        return;
    }
    rec(n - 1);
    console.log(n);
}

rec(3);