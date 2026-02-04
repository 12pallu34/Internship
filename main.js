//let a = 10;
//let b =20;
// arithmatic operator console.log(a + b)
//a = 20;
//const pie = 3.14;
//console.log(pie);
//assignment operator
//let a = 10;
//a += 20;
//console.log(a);
//concatination(string)
//switch statement
   //const strongPasswordRegex = /^(?!.*\s)(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
//let text = "hello world";

//console.log(text.search("world"));
//console.log(text.replace("world", "hi"));



const number = [1, 2, 3, 4];
const [...rest] = number;
console.log(...rest)
let num1 = [1, 2, 3];
let num2 =[4, 5, 6];
let combined = [...num1, ...num2];
console.log(combined);



let x =10;
//using if-else
    if(x==20)
    {
        console.log("true");
    }else{
        console.log("false");
    }
//using ternarry operator
x == 20 ? console.log("true") :console.log("false");