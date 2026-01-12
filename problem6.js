// Problem 6: Sum of All Numbers in an Array

const sumNumber = (numbers) => {
  let sum = 0;

  for (let num of numbers) {
    sum = sum + num;
  }

  return sum;
};

const result = sumNumber([1, 2, 3, 4]);
console.log(result);
