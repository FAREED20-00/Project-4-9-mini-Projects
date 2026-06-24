let story = 'Last weekend, I took literally the most beautiful bike ride of my life. The route is called "The 9W to Nyack" and it stretches all the way from Riverside Park in Manhattan to South Nyack, New York. It\'s really an adventure from beginning to end! It is a 48 mile loop and it literally took me an entire day. I stopped at Riverbank State Park to take some artsy photos. It was a sunny day, and I literally enjoyed every minute of it. The scenery was beautifull and the ride was very relaxing. Some people might say it was bad, but I thought it was amazing.';

let storyWords = story.split(' ');

let unnecessaryWord = 'literally';
let misspelledWord = 'beautifull';
let badWord = 'bad';

// Task 1
// console.log(storyWords);

// Task 3
let count = 0;

// Task 4
storyWords.forEach(word => {
  count++;
});

console.log(`Word count: ${count}`);

// Tasks 5 & 6
storyWords = storyWords.filter(word => {
  return word !== unnecessaryWord;
});

// Task 7
storyWords = storyWords.map(word => {
  return word === misspelledWord ? 'beautiful' : word;
});

// Task 8
const badWordIndex = storyWords.findIndex(word => {
  return word === badWord;
});

console.log(`Bad word index: ${badWordIndex}`);

// Task 9
storyWords[badWordIndex] = 'really';

// Task 10
const lengthCheck = storyWords.every(word => {
  return word.length <= 10;
});

console.log(`Every word 10 characters or less: ${lengthCheck}`);

// Task 11
const longWord = storyWords.find(word => {
  return word.length > 10;
});

console.log(`Word longer than 10 characters: ${longWord}`);

// Task 12
console.log(storyWords.join(' '));