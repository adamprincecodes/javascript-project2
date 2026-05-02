//function that reverses a string
function reverseString(str) {
  return str.split("").reverse().join("");
}

//function that counts string characters
function countStringCharacters(str) {
  const characterCount = {};
  for (let char of str) {
    if (characterCount[char]) {
      characterCount[char]++;
    } else {
      characterCount[char] = 1;
    }
  }
  return characterCount;
}

//function that capitalizes the first letter of each word in a sentence
function capitalizeFirstLetterOfEachWord(string) {
  const words = string.split(" ");
  for (let i = 0; i < words.length; i++) {
    words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
  }
  return words.join(" ");
}

//Write functions to find the maximum and minimum values in an array of numbers.
function findMaxValue(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

function findMinValue(arr) {
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}

//function that calculates the sum of all elements in an array
function sumOfElements(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

// Implement a function that filters out elements from an array based on a given condition
function filterArray(arr, condition) {
  const filteredArray = [];
  for (let i = 0; i < arr.length; i++) {
    if (condition(arr[i])) {
      filteredArray.push(arr[i]);
    }
  }
  return filteredArray;
}

//function that calculates the factorial of a given number
function calculateFactorial(n) {
  if (n === 0) {
    return 1;
  }
  return n * calculateFactorial(n - 1);
}

//function that checks if number is prime or not
function checkIfNumberIsPrime(num) {
  if (num <= 1) {
    return false;
  }
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

//function that generates the Fibonacci sequence up to a given number of terms.
function generateFibonacciSequence(n) {
  const sequence = [];
  let a = 0,
    b = 1;
  for (let i = 0; i < n; i++) {
    sequence.push(a);
    [a, b] = [b, a + b];
  }
  return sequence;
}
