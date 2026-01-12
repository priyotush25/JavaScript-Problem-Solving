// Problem 5: Remove Duplicates from an Array

const Duplicates = (numbers) =>{

    return numbers.filter((num, idx)=> numbers.indexOf(num) === idx)

}

const result = Duplicates([1, 2, 2, 3, 4, 4])
console.log(result);