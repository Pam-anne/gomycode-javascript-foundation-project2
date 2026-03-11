// Function to check if a number is prime
function isPrime(n) {
    if (n <= 1)
        return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// Example usage:
console.log(isPrime(7)); 
console.log(isPrime(10)); 