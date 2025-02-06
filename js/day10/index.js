// first mehod to create an object
const car={
    brand:"'toyota",
    model:"corolla",
    year:"2025"
};
console.log(car.brand);
console.log(car["brand"]);

const arr=["ramesh", 45, "Male"];
console.log(arr);

//second method to create an object
const person= new Object();
console.log(person);

//property add
person.name="Anurag";
person.age="20";
person.gender="Male";
console.log(person);
//delete property
delete person.age;
console.log(person);
//modify or update
person.name="Anupam";
console.log(person);

//third method to create an object
class People{
    constructure(na,ag,gen){
        this.name=na;
        this.age=ag;
        this.gender=gen;
    }
}

let per1 = new People("ram",25,"male");
let per2 = new People("shyam",27,"male");
let per3 =new People("akanksha",21,"female");
console.log(per1);

let obj ={
    name:"adarsh",
    age:21,
    account_balance:420,
    gender:"male"
}

//keys , values
 //arr = Object.keys(obj);
 arr = Object.values(obj);
console.log(arr);
const arr2 = Object.entries(obj);
console.log(arr2);

//assign use case
const obj1 = {a:1,b:2};
const obj2 = {c:3,d:4};
const obj4= {e:5,f:6};
//first method(assign operator)
const obj3 = Object.assign({},obj1,obj2,obj4);
console.log(obj3);
//second method(spread perator) 
const obj5 = {...obj1,...obj2,...obj4};
console.log(obj5);


