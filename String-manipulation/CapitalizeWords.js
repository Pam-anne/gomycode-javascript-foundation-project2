// Function to capitalize the first letter of each word in a sentence
function capitalizeWords(sentence) {
    // Split the sentence into words
    const words = sentence.split(' ');

    // Capitalize the first letter of each word
    for (let i = 0; i < words.length; i++) {
        if (words[i].length > 0) {
            words[i] = words[i][0].toUpperCase() + words[i].slice(1);
        }
    }

    // Join the words back into a sentence
    return words.join(' ');
}

console.log(capitalizeWords("javascript is fun")); 