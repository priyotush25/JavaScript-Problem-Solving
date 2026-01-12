// Problem 2: Count Vowels in a String

const findVowels = (str) =>{

    let count = 0;
    let vowels = "AEIOU";

    for(let i = 0; i < str.length; i++ ){
        
       if(vowels.includes(str[i].toUpperCase())){
        count++;
       }
    }

    return count;
}

const result = findVowels("priyotush");
console.log(result);