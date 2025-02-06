const grandparent =document.getElementById('grandparent');
const parent =document.getElementById('parent');
const chlid =document.getElementById('child');


//event bubbling and event capturing:

chlid.addEventListener('click',(event)=>{
// console.log("child clicked");
// console.log(event.target); 
// console.log(event.currentTarget);

},false)

parent.addEventListener('click',(event)=>{
// console.log("parent clicked");
//  console.log(event.target); 
// console.log(event.currentTarget);
 },false)

grandparent.addEventListener('click',(event)=>{
 // console.log("grandparent clicked");
 //console.log(event.target); : ye btata hai kisne event trigger kiya hai
//  console.log(event.currentTarget); :ishse khud ki 
 },false)
 
//addEventListener(first_event,Callback, capture);

//event delegation