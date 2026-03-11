// Function to reverse a string
function reverseString(yourStr) {
    // Split the string into an array of characters, reverse the array, then join it back to a string
    return yourStr.split('').reverse().join('');
}


console.log(reverseString("hello")); 