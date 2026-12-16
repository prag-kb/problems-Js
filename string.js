// Valid parantheses or balanced parantheses
// const para = "{[()}"

// function validPara(str){
//   const sym = {"(":")","[":"]","{":"}"}
//   const stack = []
//   for(const c of str){
//     if(c === "{" || c=== "[" || c === "(") {
//       stack.push(str[c])
//     } else if(stack.pop() === c) {
//       return false
//     }
//   }
//   return stack.length === 0
// }
// console.log(validPara(para))
// -------------------------------------------------------------------------------------------------
//Character Frequency
const word = "Hello Programmer";
function characterFreq(str){
    const map = {}
    for(const c of str){
        map[c] = (map[c] || 0) + 1
    }

    return map;
}
// ------------------------------------------------------
function findDuplicateChar(str){
    const freq = {}
    const result = []

    for(const c of str){
        freq[c] = (freq[c] || 0) + 1
    }

    for(const d of str) {
        //If needs to find non-repeating
        // if(freq[d] === 1) {
        //     result.push(d)
        // }
        // if needs to find max occuring char
        if(freq[d] >= 2) {
            result.push(d)
        }
    }
    return {freq:freq, result:result}
}
// ------------------------------------------------------
function mostFreqChar(str){
    let maxCount = 0;
    let maxChar;
    const freq = {}

    for (const c of str){
        freq[c] = (freq[c] || 0) + 1

        if(freq[c] > maxCount) {
            maxChar = c;
            maxCount = freq[c]
        }
    }
    return {maxChar: maxChar, maxCount: maxCount}
}
console.log(mostFreqChar(word))