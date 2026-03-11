// Function to generate Fibonacci sequence up to n terms
function generateFibonacci(terms) {
    let sequence = [0, 1];
    if (terms <= 1) return [0];
    if (terms === 2) return sequence;

    for (let i = 2; i < terms; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    return sequence;
}

// Usage Example:
console.log(generateFibonacci(7)); 