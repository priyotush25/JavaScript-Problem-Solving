// Problem 8: Capitalize First Letter of Each Word

const firstLetter = (str) =>{

     return str.split(" ").map(word => word[0].toUpperCase() + word.slice(1)).join(" ");
}

const result = firstLetter("hello world")
console.log(result);