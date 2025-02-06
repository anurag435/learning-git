// Object.Prototype
//obj.__proto__  --> Object.Prototype
//arr.__proto__  --> Array.Prototype ,   Array.__proto__.__proto__  -->object.Prototype
//fun.__proto__  --> Function.Prototype ,  Function.__proto__.__proto__ -->object.Prototype

//Hashing(Hash function)

//Function
function greet(){
console.log("Hello Coder Army");
console.log("mai achha hu");
console.log ("Aur batao kya haal hai");
}

greet();
greet();
greet();

//add program
//parameter
function sum(number1 , number2){
    console.log(number1+number2)
};

//function call : argument
sum(981,98);

//Multiplication : function
function multiply(number1 , number2){
    //console.log(number1*number2);
    return number1*number2;
}

let result=multiply(6,8);
//console.log(multiply(6,8));
console.log(result); 

const fun = function(){
    console.log("Hello bhai kya haal chaal,kaise ho sb");
    console.log("Mai badhiya hu");
    return "Money";
    //return ke neeche ka print nhi hoga
    //console.log("Aur kya chal rha hai")
}

//fun();
console.log(fun());

//Arrow function
 fun = ()=>{
    console.log("Hello Coder");
}
fun();

// const sum=function(number1,number2){
//   console.log( number1+number2)
//}
//sum(45,5);

//sum of two numbers using arrow function
sum = (number1,number2)=> console.log(number1+number2);
sum(5,7);

//cube of a number using arrow function
const cube=(number)=>number*number*number;
console.log(cube(4));


//  spread operator or rest operator
// let arr = [2,3,4,5];

//  let arr2 = [...arr];

// const sum = function(...number){
//     // for loop sum nikal sakta hu
//    console.log(number);
// }

// sum(2,3,4);
// sum(4,6,1,10,13);
// sum(2,3);

let obj = {
    name: "Rohit",
    age:30,
    amount:420,
}

// const {name , amount} = obj;
// console.log(name,amount);
// Homework pass by value or pass by reference

// function fun({name, amount}){
//    console.log(name , amount);
// }
// fun(obj);
// function love(obj1){
//     console.log(obj1);
// }
// love(obj);

let obj1 = {
    a:1,
    b:2,
}

let obj2 = {
    c:1,
    d:2,
}

obj2 = Object.create(obj1);
// obj2.__proto__ = obj1;
// console.log(obj2.__proto__)
