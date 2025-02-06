//Coundown timer for olympics 2028
//Days,Hours,Minutes,Seconds

const date2=new Date("2028-07-14T00:00:00").getTime();

function countdown(){

const date1=new Date().getTime();

const date  = date2-date1;
console.log("Days");
const days = Math.floor(date/(1000*60*60*24));
console.log("Hours");
const hour = Math.floor((date/(1000*60*60))%24);
console.log("Minutes")
const minute = Math.floor((date/(1000*60))%60);
console.log("Seconds");
const second =Math.floor((date/(1000))%60);

document.getElementById("days").textContent=days;
document.getElementById("hours").textContent= hour;
document.getElementById("minutes").textContent=minute;
document.getElementById("seconds").textContent=second;


}

setInterval(countdown,1000);














//******************************************************************************************
//console.log(`Olympics CountDownTime: Days:${days} hours:${hour} minutes:${minute} seconds:${second}`);

//const IndianTime=date.toLocaleString();
//timer.innerHTML=IndianTime;
//console.log(date);

//const countdown =document.getElementById('root')
