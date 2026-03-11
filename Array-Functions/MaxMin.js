// Function to find the maximum value in an array
function findMax(arrayNumbers) {
    return Math.max(...arrayNumbers);
}

// Function to find the minimum value in an array
function findMin(arrayNumbers) {
    return Math.min(...arrayNumbers);
}

const numbers = [4, 7, 1, 9, 2];
console.log(findMax(numbers)); 
console.log(findMin(numbers)); 