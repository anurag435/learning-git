// function fetchuser(){
//     console.log("fetching the user details.....")
//     setTimeout(()=>{
//         console.log("Data fetched succesfully")
//         const name = "Rohit";
//         //data fetched from backend

//        meet(name);
//     },2000)
// }


// function fetchuser(){
//     console.log("fetching the user details.....")
//     setTimeout(()=>{
//         console.log("Data fetched succesfully")
//         const name = "Rohit";
//         //data fetched from backend

//        meet(name);
//     },2000)
// }


//callback


// //callback funtion:
// function fetchuser(callback){
//     console.log("fetching the user details.....")
//     setTimeout(()=>{
//         console.log("Data fetched succesfully")
//         const obj={ 
//             name :"Rohit",
//             age:28,
//             city:"Delhi",
//         };
//         //data fetched from backend

//        callback(obj);
//     },2000)
// }

// function greet(obj){
//     console.log(`Hello ${ obj.name}`);
// }

// function meet(obj){
//     console.log(`Hello ${obj.name},i will meet you in delhi`);
// }

// function edit(obj){
//     console.log(`Edit ${obj.name},of the user`);
// }

// function printAge(obj){
//     console.log(`User ${obj.age}`)
// }

// fetchuser(greet);
// fetchuser(meet);
// fetchuser(edit);











// { 
//     name :"Rohit",
//     age:28,
//     city:"Delhi",
// }
// 1:greet
// 2:meet
// 3:edit
// 4:printAge
 
function fetchdata(callback){
    console.log("Fetched info of user");

    setTimeout(()=>{
        console.log("User detail fetched succesfully");
        const obj={ 
            name :"Rohit",
            age:28,
            city:"Delhi",
        }
        callback(obj);
    },2000)
}

function greet(obj){
    console.log(`Hello ${ obj.name}`);
}

function meet(obj){
    console.log(`Hello ${obj.name},i will meet you in delhi`);
}

function edit(obj){
    console.log(`Edit ${obj.name},of the user`);
}

function printAge(obj){
    console.log(`User ${obj.age}`)
}

fetchdata(greet); 

