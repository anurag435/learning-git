const form=document.querySelector('form');

// form.addEventListener('input',(event)=>{
//     console.log(event.target.value);
// })


// form.addEventListener('change',(event)=>{
//     console.log(event.target.value);
// })

// form.addEventListener('focusin',(event)=>{
//     console.log(event.target.value);
// })

// form.addEventListener('focusout',(event)=>{
//     console.log(event.target.value);
// })

// form.addEventListener('click',(event)=>{
//     // console.log(event.target.value);
//     console.log("single click");
// })


// form.addEventListener('dbclick',(event)=>{
//     // console.log(event.target.value);
//     console.log("double click");
// })


// form.addEventListener('submit',(event)=>{
//     //console.log(event.target.value);
//     console.log("form submitted");
// })


// form.addEventListener('reset',(event)=>{
//     //console.log(event.target.value);
//     console.log("form reseted");
// })

form.addEventListener('submit',(event)=>{

    event.preventDefault();// ishsee information submit ho jayegi pgr page refresh nhi hoga

    // const first = document.getElementById("first");
    // console.log(first.value);

    // const second = document.getElementById("second");
    // console.log(second.value);

    // const third = document.getElementById("third");
    // console.log(third.value);

    const data = new FormData(form);   //store all the data of form in key value pairs
    for (let [key,value] of data.entries())
        console.log(key,value);
//     console.log(Array.from(data.keys()));
//     console.log(Array.from(data.values()));
})



// const result = document.getElementById('result');
// result.innerText = `${first.value}   ${second.value} is a good boy`;

// document.body.append(result);
