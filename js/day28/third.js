// JS is a single threaded synchronous language:

//JS behaviour : Asynchronous bhi hai

console.log("10");

setTimeout(()=>{
    console.log("20");
},2000);
//setTimeout is not part of js, this is part of web API
console.log("30");


//single threaded : one task will be executed at a time;

console.log("10");

const timer = Date.now();
//Older time
while(Date.now()-timer<2000){
    //wait for 2 second
}
console.log("20");
console.log("30");



