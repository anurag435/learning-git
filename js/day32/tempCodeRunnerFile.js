const restaurant = [];
const images = ["First","second","third","fourth","fifth","sixth","seventh","Eigth","nine","tenth"];
const rest_name = ["The Gourmet Kitchen",
  "Spice Symphony",
  "Urban Tandoor",
  "Blue Lagoon Bistro",
  "Sunset Grill",
  "The Pasta House",
  "Saffron Spice",
  "The Burger Joint",
  "Dragon's Delight",
  "Cafe Mocha Bliss",
  "The Seafood Shack",
  "Garden Eatery",
  "Basil & Thyme",
  "Heavenly Bites",
  "The Rustic Spoon",
  "Chow Down Corner",
  "Mama's Table",
  "The Pizza Oven",
  "Savory Street",
  "Zest & Zing"
];
const foodTypes = [
    "Italian",
    "Mexican",
    "Chinese",
    "Indian",
    "Japanese",
    "Mediterranean",
    "Thai",
    "American",
    "French",
    "Korean"
];
const delhiLocations = [
    "India Gate",
    "Red Fort",
    "Qutub Minar",
    "Lotus Temple",
    "Akshardham Temple",
    "Humayun's Tomb",
    "Connaught Place",
    "Jama Masjid",
    "Lodhi Garden",
    "Chandni Chowk"
  ];
  

for(let i=0;i<100;i++){
 
    const obj = {};
    obj["image"] = images[Math.floor(Math.random()*10)];
    obj["name"] = rest_name[Math.floor(Math.random()*20)];
    obj["rating"] = Math.floor(Math.random()*5+1);
    obj["food_type"] = foodTypes[Math.floor(Math.random()*10)];
    obj["Price_for_two"] = Math.floor(Math.random()*2401+100);
    obj["location"] = delhiLocations[Math.floor(Math.random()*10)];
    obj["distance_from_Customer_house"] = Math.floor(Math.random()*10+1).toFixed(1);
    obj["offers"] = Math.floor(Math.random()*30);
    obj["alcohol"] = Math.random() > 0.7;
    obj["Restaurant_open_time"]  = Math.floor( Math.random()*24);
    obj["Restaurant_close_time"] = (obj["Restaurant_open_time"]+12)%24;


    restaurant.push(obj);

}

console.log(restaurant);

//Convert above Array  into JSON(Homework);
    
const jsonFormat = JSON.stringify(restaurant, null, 2);
console.log(jsonFormat);

