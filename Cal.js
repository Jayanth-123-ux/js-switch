// Print the Calculator opertions by using the Switch statement 

let num1=30
let num2=30
let op1="-"

switch(op1){
    case "+":
        console.log(num1+num2)
        break;
    case "-":
        console.log(num1-num2)
        break;
    case "*":
        console.log(num1*num2)
        break;
    case "/":
        if(num2%num1==0){
            console.log(num2%num1)
        }else
            console.log(num1/num2)
        break;
    default:
        console.log("No Operation happend")
}