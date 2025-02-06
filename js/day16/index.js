//reduce
const arr=[1,2,3,4,5];
//const result= arr.reduce(callback function ,initialization)
const result =arr.reduce((acc,curr)=>acc+curr,0);
//acc=accumulator, curr=current value
console.log(result);

let arr1 = ["banana", "orange","apple","orange","apple","orange","banana","grapes"];
//final result object ke form me hoga
const result1 =arr1.reduce((acc,curr)=>{
    if(acc.hasOwnProperty(curr))
        acc[curr]++;
    else
     acc[curr]=1;

     result=acc;
},{})
//const result = arr.reduce((acc,curr)=>{
//    acc.hasOwnProperty(curr) ? acc[curr]++ : acc[curr]=1;
//    return acc;
//},{})
//console.log(result);

let obj = {
    name:"rohit",
    age:10,
    orange:1,
}
let curr = "apple";
// obj.apple = 1;
// obj["apple"]=1;
// obj[curr] = 1;
if(obj.hasOwnProperty(curr))
    obj[curr]++;
else
   obj[curr]=1;

console.log(obj);

// filter hamesha array ke upr lgta hai

//let arr = [10,20,10,30,10]
// set : unique value
// const set1 = new Set([10,20,30,40,10,30]);
// console.log(typeof set1);

// const set1 = new Set();
// set1.add(4);
// set1.add(6);
// set1.add("Rohit");
// set1.add(30);

// // delete
// set1.delete(6);

// console.log(set1.size);

// const user_id = new Set(["rohit_negi9","Mohi_91","ravi.93","chavi_90","sumit._90"]);
// let new_user = "rohit_negi9";
// console.log(user_id.has(new_user));

// user_id.clear();
// console.log(user_id);

// let arr = [10,30,20,10,40,50,30];
// const set1 = new Set(arr);
// arr = [...set1];
// console.log(arr);

let set1 = new Set([10,20,30,40,50]);
let set2 = new Set([10,20,70,40]);
//union of sets
// let set3 = new Set([...set1,...set2]);
// console.log(set3);

// intersection of sets
// filter: array
// const result =  new Set([...set1].filter((num)=>set2.has(num)));
// console.log(result)

//  Iterate over set
// for of: iterator
// for(let value of set1)
//     console.log(value);
// for each 
set1.forEach((value)=>console.log(value));

//Map
//  key value pair: key should be unique
// const map1 = new Map();
// map1.set(3,90);
// map1.set("Rohit",45);
// map1.set(20,"Mohan");
// // map1.set("Rohit",40); value ko update karega

// map1.delete(3);

// // console.log(map1);
// console.log(map1.has("Rohit"));
// console.log(map1.size);
// map1.clear();
// console.log(map1);

const map1 = new Map([[4,"rohit"],["Moahn","rohan"],[30,9], [63,78]]);

// console.log(map1);
// for of loop
// for(let [key,value] of map1)
//     console.log(key, value);

// console.log(map1["4"]);

// Object:
// keys: string or symbol
// maps:
// keys:number, string, object



