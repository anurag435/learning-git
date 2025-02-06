//<li>TS</li>

//***************************creating an element************************************
//function attach(content){
//let element= document.createElement('li');
//element.innerHTML=content;

//const element2= document.createElement('li');
//element2.innerHTML=content+"V2.0"

//const parent= document.getElementById("root");
//parent.appendChild(element);
//parent.append(element,element2);
//};

//attach("TS");
//attach("React");
//attach("Node");

//*******************************creating a text Node**************************

//const element= document.createTextNode("Hello Coder Army");

//const parent=document.getElementById("root");
//parent.append(element);

//**************************Creating an attribute node************************

//const element=document.createAttribute("id");
//element.value="first";

//const curr_list= document.querySelector('li');
//curr_list.setAttributeNode(element);

//access to second list
//const parent = document.getElementById("root");
//parent.children[1].setAttributeNode(element);


//acccess attribute of an element

//const element = document.getElementById("root");
//console.log(element.getAttribute("class"));
//element.setAttribute("custom", "29");
//element.setAttribute("class","rohan");
//element.removeAttribute("custom");


//********************************Add nodes to the DOM********************************

const parent=document.getElementById("root");

const element =document.createElement('li');
element.innerHTML="TS";

parent.prepend(element);