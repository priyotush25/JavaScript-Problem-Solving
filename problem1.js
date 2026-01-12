// Problem 1: Reverse a String

const Reverse = (str) =>{
    return str.split("").reverse().join("");
}

const result =  Reverse("Hello")

console.log(result);