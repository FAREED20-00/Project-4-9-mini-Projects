// The phrase to translate into whale talk
const input = 'turpentine and turtles';

// Array containing all vowels
const vowels = ['a', 'e', 'i', 'o', 'u'];

// Empty array to store whale talk vowels
const resultArray = [];

// Loop through each letter in the input string
for (let i = 0; i < input.length; i++) {
  // Double e's
  if (input[i] === 'e') {
    resultArray.push(input[i]);
  }

  // Double u's
  if (input[i] === 'u') {
    resultArray.push(input[i]);
  }

  // Compare each input letter with each vowel
  for (let j = 0; j < vowels.length; j++) {
    if (input[i] === vowels[j]) {
      resultArray.push(input[i]);
    }
  }
}

// Display the array of collected vowels
console.log(resultArray);

// Join array elements into a string and capitalize
const resultString = resultArray.join('').toUpperCase();

// Display the final whale talk translation
console.log(resultString);