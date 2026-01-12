// Problem 7: Find Even Numbers in an Array

const evenNumbers = (numbers) =>{

    return numbers.filter((num)=> num%2 == 0 )

}

const result = evenNumbers([1, 2, 3, 4, 5, 6])
console.log(result);