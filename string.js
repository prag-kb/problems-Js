// Valid parantheses or balanced parantheses
const para = "{[()}"

function validPara(str){
  const sym = {"(":")","[":"]","{":"}"}
  const stack = []
  for(const c of str){
    if(c === "{" || c=== "[" || c === "(") {
      stack.push(str[c])
    } else if(stack.pop() === c) {
      return false
    }
  }
  return stack.length === 0
}
console.log(validPara(para))