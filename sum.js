function sum(a,b) {
    return a+b;
};

function myfun(input) {
    if (typeof input !== 'number') {
        throw new Error("Invalid Input");
    }
}

export { sum, myfun };