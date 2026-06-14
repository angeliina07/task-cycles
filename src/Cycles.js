// 1. Сумма четных чисел в диапазоне [a, b]
function rangeSum(a, b) {
    let sum = 0;
    for (let i = a; i <= b; i++) {
        if (i % 2 === 0) {
            sum += i;
        }
    }
    return sum;
}

// 2. Количество делений на 2, пока результат > 0.1
function iterationCount(n) {
    let count = 0;
    let current = n;
    while (current > 0.1) {
        current /= 2;
        count++;
    }
    return count;
}

// 3. Замена каждого третьего символа на "_"
function symbolsReplace(str) {
    let result = '';
    let i = 0;
    do {
        if ((i + 1) % 3 === 0) {
            result += '_';
        } else {
            result += str[i];
        }
        i++;
    } while (i < str.length);
    return result;
}

module.exports = { rangeSum, iterationCount, symbolsReplace };
