// Function to calculate the sum of all elements in an array
function arraySum(arrays){
    // Initialize sum
    let sum =0
    for(let num of arrays){
        sum+=num    
    }
    return sum;
 
}
const numbers = [1, 2, 3, 4, 5];
console.log(arraySum(numbers))