// solution of problem of callback hell

//async task 
//weather:

const Promises = fetch(`http://api.weatherapi.com/v1/current.json?key=93d63e0b89a84debb17194606252201&q=London&aqi=yes`);

// Promises.then((response)=>{
//     const pro2 = response.json();
//     pro2.then((data)=>{
//         console.log(data);
//     })
// })




//promise chaining****

// Promises.then((response)=>{
//     return response.json();
// }).then((data)=>{
//     console.log(data);
// })
 

// Promises
// .then((response)=>response.json())
// .then(data=>console.log(data))
 


fetch(`http://api.weatherapi.com/v1/current.json?key=93d63e0b89a84debb17194606252201&q=London&aqi=yes`)
.then((response)=>response.json())
.then(data=>console.log(data.current.temp_f))
.catch((error)=>console.log(error));
 

    






// console.log(Promises);

// Promises.then((response)=>{
//   console.log(response);
// }).catch((error)=>{
//     console.log(error);
// })
   

//three state of promises : pending  resolve  reject