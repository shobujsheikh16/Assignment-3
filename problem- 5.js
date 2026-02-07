function analyzeText(str) {
   
    if (typeof str !== 'string' || str.trim().length === 0) {
        return "Invalid";
    }

    let textWithoutSpace = str.split(" ").join("");
    let totalToken = textWithoutSpace.length;

    let words = str.split(" "); 
    let longestWord = "";

    for (let word of words) {
     
        if (word.length > longestWord.length) {
            longestWord = word;
        }
    }

    return {
        longwords: longestWord,
        token: totalToken
    };
}


console.log(analyzeText("Programming is fun"));
console.log(analyzeText("A I"));
console.log(analyzeText("The quick fox"));
console.log(analyzeText({text: "Hello"}));
console.log(analyzeText("   "));