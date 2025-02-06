//callback hell

//fetchuser(greet);

//Domino's pizza order kr rahe ho:

// callback = ()=>{
//     preparingOrder();
// }

//callback hell
function placeOrder(callback){
    console.log("Talking with Domino's");

    setTimeout(()=>{
        console.log("Order placed succesfully");
        callback();
    },2000)
};

function preparingOrder(callback){
    console.log("Pizza preparation started...");

    setTimeout(()=>{
        console.log("Pizza preparation Done");
        callback();
    },5000)
};

function pickupOrder(callback){
    console.log("Reaching restaurant for picking order");

    setTimeout(()=>{
        console.log("Order picked up by Delivery Boy");
        callback();
    },3000)
};

function deliverOrder(){
    console.log("Delivery boy on the way");

    setTimeout(()=>{
        console.log("Order Delivered succesfully");
    },5000)
};
// placeOrder(preparingOrder);
placeOrder(()=>{
    preparingOrder(()=>{
        pickupOrder(()=>{
            deliverOrder();
        });
    });
});

//1.callback hell ki code readeability bahut kharab hai
//2.aur callback hell me eak function dusre pe dependent rhta hai
//3. callback hell is hard to debug


