const words = ['apple', 'banana', 'apple', 'cherry', 'banana', 'apple'];
// Count each element found inside an array into an object
const wordCount = words.reduce((acc, word) => {
    acc[word] === undefined ? acc[word] = 1 : acc[word]++;
    return acc;
}, {});
console.log(wordCount);

// From the resulted object, find a word that has the highest count
const highestCountedWord = Object.entries(wordCount).reduce((acc, w) => {
    if (w[1] > acc[1]) {
        acc[0] = w[0];
        acc[1] = w[1];
    } 
    return acc;
}, ['fruit', 0]);
console.log(highestCountedWord[0]);