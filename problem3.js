// Problem 3: Check for Palindrome

const Palindrome = (str) =>{

    const reverse = str.split("").reverse().join("");
   return str.toLowerCase() == reverse.toLowerCase();
    
}


const result = Palindrome("Madam")
console.log(result);