const numbers = [8, 4, 7, 9, 2];

// Define a normal function for the condition
function greaterThanFive(num) {
    return num > 5;
}

// Function to filter elements based on a condition
function filterArray(arr, condition) {
    return arr.filter(condition);
}

console.log(filterArray(numbers, greaterThanFive)); 