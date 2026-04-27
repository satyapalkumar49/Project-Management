
//1. Write a program in javascript to generate the first N Fibonacci numbers.

let n = 10; 
let fibonacciSeries = [];
function generateFibonacci(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    fibonacciSeries[0] = 0;
    fibonacciSeries[1] = 1;

    for (let i = 2; i < n; i++) {
        fibonacciSeries[i] = fibonacciSeries[i - 1] + fibonacciSeries[i - 2];
    }

    return fibonacciSeries;
}

generateFibonacci(n);


// 4. Print all prime numbers between 1 and N. (Sample Input: 20 → Output: 2 3 5 7 11 13 17 19)
function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}
function printPrimesUpToN(n) {
    let primes = [];
    for (let i = 2; i <= n; i++) {
        if (isPrime(i)) {
            primes.push(i);
        }
    }
    return primes;
}
printPrimesUpToN(20);


// 10. Vowel & Consonant Counter
function countVowConso(str) {
    const vowels = 'aeiouAEIOU';
    let vowelCount = 0;
    let consonantCount = 0;

    for (let char of str) {
        if (char.match(/[a-zA-Z]/)) { // Check if it's a letter
            if (vowels.includes(char)) {
                vowelCount++;
            } else {
                consonantCount++;
            }
        }
    }

    return { vowelCount, consonantCount };
}

// 3. Check whether a given number is an Armstrong number.
function isArmNum(num) {
    const strNum = num.toString();
    const length = strNum.length;
    let sum = 0;

    for (let digit of strNum) {
        sum += Math.pow(parseInt(digit), length);
    }

    return sum === num;
}

// 7. Write a recursive function to find the sum of digits of a given number.
function sumOfDigits(num) {
    if (num === 0) return 0;
    return num % 10 + sumOfDigits(Math.floor(num / 10));
}

//2. Write a function to check if a number is a palindrome (reads the same backward).
function isPalindrome(num) {
    const strNum = num.toString();
    const reversedStr = strNum.split('').reverse().join('');
    return strNum === reversedStr;
}
