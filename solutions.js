// 1) Reverse a String
function reverseString(inputString) {
  var reversedResult = '';
  for (var i = inputString.length - 1; i >= 0; i--) {
    reversedResult = reversedResult + inputString[i];
  }
  return reversedResult;
}

// output for Problem 1
console.log("Problem 1: " + reverseString("hello"));

// 2) Count Vowels in a String
function countVowels(inputString) {
  var vowelCount = 0;
  var vowelsList = 'aeiouAEIOU';
  for (var i = 0; i < inputString.length; i++) {
    var currentChar = inputString[i];
    if (vowelsList.indexOf(currentChar) !== -1) {
      vowelCount = vowelCount + 1;
    }
  }
  return vowelCount;
}

// output for Problem 2
console.log("Problem 2: " + countVowels("programming"));

// 3) Check for Palindrome
function isPalindrome(inputString) {
  var lowercaseString = inputString.toLowerCase();
  var reversedString = reverseString(lowercaseString);
  if (lowercaseString === reversedString) {
    return true;
  } else {
    return false;
  }
}

// output for Problem 3
console.log("Problem 3: " + isPalindrome("madam"));

// 4) Find the Maximum Number
function findMaxNumber(numbersArray) {
  var maximumValue = numbersArray[0];
  for (var i = 1; i < numbersArray.length; i++) {
    if (numbersArray[i] > maximumValue) {
      maximumValue = numbersArray[i];
    }
  }
  return maximumValue;
}

// output for Problem 4
console.log("Problem 4: " + findMaxNumber([5, 1, 9, 3]));

// 5) Remove Duplicates from an Array
function removeDuplicates(numbersArray) {
  var uniqueArray = [];
  for (var i = 0; i < numbersArray.length; i++) {
    var currentValue = numbersArray[i];
    if (uniqueArray.indexOf(currentValue) === -1) {
      uniqueArray.push(currentValue);
    }
  }
  return uniqueArray;
}

// output for Problem 5
console.log("Problem 5: " + removeDuplicates([1, 2, 2, 3, 4, 4]));

// 6) Sum of All Numbers in an Array
function sumArray(numbersArray) {
  var totalSum = 0;
  for (var i = 0; i < numbersArray.length; i++) {
    totalSum = totalSum + numbersArray[i];
  }
  return totalSum;
}

// output for Problem 6
console.log("Problem 6: " + sumArray([1, 2, 3, 4]));

// 7) Find Even Numbers in an Array
function findEvenNumbers(numbersArray) {
  var evenNumbers = [];
  for (var i = 0; i < numbersArray.length; i++) {
    if (numbersArray[i] % 2 === 0) {
      evenNumbers.push(numbersArray[i]);
    }
  }
  return evenNumbers;
}

// output for Problem 7
console.log("Problem 7: " + findEvenNumbers([1, 2, 3, 4, 5, 6]));

// 8) Capitalize First Letter of Each Word
function capitalizeWords(inputString) {
  var words = inputString.split(' ');
  for (var i = 0; i < words.length; i++) {
    var currentWord = words[i];
    if (currentWord.length > 0) {
      words[i] = currentWord[0].toUpperCase() + currentWord.slice(1);
    }
  }
  return words.join(' ');
}

// output for Problem 8
console.log("Problem 8: " + capitalizeWords("hello world"));

// 9) Factorial of a Number
function factorial(inputNumber) {
  if (inputNumber === 0) {
    return 1;
  }
  var factorialResult = 1;
  for (var i = 1; i <= inputNumber; i++) {
    factorialResult = factorialResult * i;
  }
  return factorialResult;
}

// output for Problem 9
console.log("Problem 9: " + factorial(5));

// 10) PingPong Challenge (1 to limit, default 20)
function pingPong(limitNumber) {
  if (typeof limitNumber === 'undefined') {
    limitNumber = 20;
  }
  var outputList = [];
  for (var i = 1; i <= limitNumber; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      outputList.push('PingPong');
    } else if (i % 3 === 0) {
      outputList.push('Ping');
    } else if (i % 5 === 0) {
      outputList.push('Pong');
    } else {
      outputList.push(i);
    }
  }
  return outputList;
}

// output for Problem 10
console.log("Problem 10: " + pingPong(20));

// helper to print ping-pong
function printPingPong(limitNumber) {
  var valuesList = pingPong(limitNumber);
  for (var i = 0; i < valuesList.length; i++) {
    console.log(valuesList[i]);
  }
}

