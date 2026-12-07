function decodeString(s: string): string {
    // we will have single stack 
    const stk = []
    let tempStr = ''
    let tempNum = 0
    for(let char of s){
        if(char == '['){
            stk.push(tempStr)
            tempStr = ''    
            stk.push(tempNum)
            tempNum = 0
        }else if(char == ']'){
            let prevNum = stk.pop()
            let newStr = ''
            for(let i = 0; i < prevNum; i++ ){
                newStr += tempStr
            }
            let prevStr = stk.pop() ?? ''
            // stk.push(prevStr + newStr)
            tempStr = prevStr + newStr
        }else if(!!Number(char) || char == '0'){
            tempNum = 10*tempNum + Number(char)
        }else{
            tempStr += char
        }
        console.log("char: ", char, " tempNum: ", tempNum, " tempStr: ", tempStr, "stk: ", stk)
    }
    return tempStr
};