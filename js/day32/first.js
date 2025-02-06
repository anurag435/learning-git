// const restaurant = [];
// const images = ["First","second","third","fourth","fifth","sixth","seventh","Eigth","nine","tenth"];
// const rest_name = ["The Gourmet Kitchen",
//   "Spice Symphony",
//   "Urban Tandoor",
//   "Blue Lagoon Bistro",
//   "Sunset Grill",
//   "The Pasta House",
//   "Saffron Spice",
//   "The Burger Joint",
//   "Dragon's Delight",
//   "Cafe Mocha Bliss",
//   "The Seafood Shack",
//   "Garden Eatery",
//   "Basil & Thyme",
//   "Heavenly Bites",
//   "The Rustic Spoon",
//   "Chow Down Corner",
//   "Mama's Table",
//   "The Pizza Oven",
//   "Savory Street",
//   "Zest & Zing"
// ];
// const foodTypes = [
//     "Italian",
//     "Mexican",
//     "Chinese",
//     "Indian",
//     "Japanese",
//     "Mediterranean",
//     "Thai",
//     "American",
//     "French",
//     "Korean"
// ];
// const delhiLocations = [
//     "India Gate",
//     "Red Fort",
//     "Qutub Minar",
//     "Lotus Temple",
//     "Akshardham Temple",
//     "Humayun's Tomb",
//     "Connaught Place",
//     "Jama Masjid",
//     "Lodhi Garden",
//     "Chandni Chowk"
//   ];
  

// for(let i=0;i<100;i++){
 
//     const obj = {};
//     obj["image"] = images[Math.floor(Math.random()*10)];
//     obj["name"] = rest_name[Math.floor(Math.random()*20)];
//     obj["rating"] = Math.floor(Math.random()*5+1);
//     obj["food_type"] = foodTypes[Math.floor(Math.random()*10)];
//     obj["Price_for_two"] = Math.floor(Math.random()*2401+100);
//     obj["location"] = delhiLocations[Math.floor(Math.random()*10)];
//     obj["distance_from_Customer_house"] = Math.floor(Math.random()*10+1).toFixed(1);
//     obj["offers"] = Math.floor(Math.random()*30);
//     obj["alcohol"] = Math.random() > 0.7;
//     obj["Restaurant_open_time"]  = Math.floor( Math.random()*24);
//     obj["Restaurant_close_time"] = (obj["Restaurant_open_time"]+12)%24;


//     restaurant.push(obj);

// }

// console.log(restaurant);

// //Convert above Array  into JSON(Homework);
    
// const jsonFormat = JSON.stringify(restaurant, null, 2);
// console.log(jsonFormat);


const restaurants = [
    // {   
    //     "image"
    //     "Price_for_two": 1972,
    //     "location": "Humayun's Tomb",
    //     "distance_from_Customer_house": "6.0",
    //     "offers": 13,
    //     "alcohol": false,
    //     "Restaurant_open_time": 23,
    //     "Restaurant_close_time": 11
    //   },
      {
        "image": "fourth",
        "name": "Mama's Table",
        "rating": 5,
        "food_type": "Japanese",
        "Price_for_two": 1460,
        "location": "Qutub Minar",
        "distance_from_Customer_house": "3.0",
        "offers": 22,
        "alcohol": false,
        "Restaurant_open_time": 6,
        "Restaurant_close_time": 18
      },
      {
        "image": "seventh",
        "name": "Cafe Mocha Bliss",
        "rating": 1,
        "food_type": "Chinese",
        "Price_for_two": 1676,
        "location": "Akshardham Temple",
        "distance_from_Customer_house": "3.0",
        "offers": 1,
        "alcohol": true,
        "Restaurant_open_time": 17,
        "Restaurant_close_time": 5
      },
      {
        "image": "seventh",
        "name": "The Rustic Spoon",
        "rating": 5,
        "food_type": "Mexican",
        "Price_for_two": 895,
        "location": "Qutub Minar",
        "distance_from_Customer_house": "5.0",
        "offers": 11,
        "alcohol": false,
        "Restaurant_open_time": 9,
        "Restaurant_close_time": 21
      },
      {
        "image": "fourth",
        "name": "The Rustic Spoon",
        "rating": 1,
        "food_type": "Chinese",
        "Price_for_two": 566,
        "location": "Jama Masjid",
        "distance_from_Customer_house": "4.0",
        "offers": 10,
        "alcohol": false,
        "Restaurant_open_time": 8,
        "Restaurant_close_time": 20
      },
      {
        "image": "Eigth",
        "name": "Blue Lagoon Bistro",
        "rating": 5,
        "food_type": "Thai",
        "Price_for_two": 428,
        "location": "Red Fort",
        "distance_from_Customer_house": "7.0",
        "offers": 15,
        "alcohol": false,
        "Restaurant_open_time": 9,
        "Restaurant_close_time": 21
      },
      {
        "image": "second",
        "name": "The Seafood Shack",
        "rating": 2,
        "food_type": "Japanese",
        "Price_for_two": 1580,
        "location": "Akshardham Temple",
        "distance_from_Customer_house": "1.0",
        "offers": 21,
        "alcohol": false,
        "Restaurant_open_time": 11,
        "Restaurant_close_time": 23
      },
      {
        "image": "First",
        "name": "The Pasta House",
        "rating": 4,
        "food_type": "Japanese",
        "Price_for_two": 1919,
        "location": "Qutub Minar",
        "distance_from_Customer_house": "1.0",
        "offers": 2,
        "alcohol": true,
        "Restaurant_open_time": 2,
        "Restaurant_close_time": 14
      },
      {
        "image": "fifth",
        "name": "The Pasta House",
        "rating": 1,
        "food_type": "Thai",
        "Price_for_two": 2076,
        "location": "Akshardham Temple",
        "distance_from_Customer_house": "3.0",
        "offers": 0,
        "alcohol": false,
        "Restaurant_open_time": 22,
        "Restaurant_close_time": 10
      },
      {
        "image": "nine",
        "name": "The Pizza Oven",
        "rating": 4,
        "food_type": "Italian",
        "Price_for_two": 1600,
        "location": "Chandni Chowk",
        "distance_from_Customer_house": "4.0",
        "offers": 10,
        "alcohol": false,
        "Restaurant_open_time": 20,
        "Restaurant_close_time": 8
      },
      {
        "image": "First",
        "name": "Basil & Thyme",
        "rating": 3,
        "food_type": "Italian",
        "Price_for_two": 1212,
        "location": "Humayun's Tomb",
        "distance_from_Customer_house": "9.0",
        "offers": 6,
        "alcohol": false,
        "Restaurant_open_time": 0,
        "Restaurant_close_time": 12
      },
      {
        "image": "Eigth",
        "name": "Sunset Grill",
        "rating": 4,
        "food_type": "Korean",
        "Price_for_two": 1569,
        "location": "Lodhi Garden",
        "distance_from_Customer_house": "4.0",
        "offers": 5,
        "alcohol": false,
        "Restaurant_open_time": 12,
        "Restaurant_close_time": 0
      },
      {
        "image": "tenth",
        "name": "Basil & Thyme",
        "rating": 1,
        "food_type": "Thai",
        "Price_for_two": 568,
        "location": "Jama Masjid",
        "distance_from_Customer_house": "9.0",
        "offers": 27,
        "alcohol": false,
        "Restaurant_open_time": 17,
        "Restaurant_close_time": 5
      },
      {
        "image": "sixth",
        "name": "Zest & Zing",
        "rating": 1,
        "food_type": "Chinese",
        "Price_for_two": 215,
        "location": "Jama Masjid",
        "distance_from_Customer_house": "8.0",
        "offers": 0,
        "alcohol": false,
        "Restaurant_open_time": 8,
        "Restaurant_close_time": 20
      },
      {
        "image": "tenth",
        "name": "Cafe Mocha Bliss",
        "rating": 1,
        "food_type": "American",
        "Price_for_two": 707,
        "location": "Lotus Temple",
        "distance_from_Customer_house": "7.0",
        "offers": 27,
        "alcohol": false,
        "Restaurant_open_time": 4,
        "Restaurant_close_time": 16
      },
      {
        "image": "seventh",
        "name": "Garden Eatery",
        "rating": 4,
        "food_type": "Italian",
        "Price_for_two": 2229,
        "location": "Connaught Place",
        "distance_from_Customer_house": "2.0",
        "offers": 8,
        "alcohol": false,
        "Restaurant_open_time": 5,
        "Restaurant_close_time": 17
      },
      {
        "image": "second",
        "name": "Cafe Mocha Bliss",
        "rating": 2,
        "food_type": "Italian",
        "Price_for_two": 1759,
        "location": "Jama Masjid",
        "distance_from_Customer_house": "2.0",
        "offers": 11,
        "alcohol": false,
        "Restaurant_open_time": 20,
        "Restaurant_close_time": 8
      },
      {
        "image": "First",
        "name": "Savory Street",
        "rating": 2,
        "food_type": "Chinese",
        "Price_for_two": 1415,
        "location": "Humayun's Tomb",
        "distance_from_Customer_house": "5.0",
        "offers": 15,
        "alcohol": true,
        "Restaurant_open_time": 3,
        "Restaurant_close_time": 15
      },
      {
        "image": "tenth",
        "name": "The Pizza Oven",
        "rating": 3,
        "food_type": "Thai",
        "Price_for_two": 355,
        "location": "Humayun's Tomb",
        "distance_from_Customer_house": "5.0",
        "offers": 16,
        "alcohol": false,
        "Restaurant_open_time": 10,
        "Restaurant_close_time": 22
      },
      {
        "image": "sixth",
        "name": "Dragon's Delight",
        "rating": 3,
        "food_type": "Italian",
        "Price_for_two": 731,
        "location": "Chandni Chowk",
        "distance_from_Customer_house": "7.0",
        "offers": 26,
        "alcohol": false,
        "Restaurant_open_time": 15,
        "Restaurant_close_time": 3
      },
      {
        "image": "Eigth",
        "name": "Mama's Table",
        "rating": 4,
        "food_type": "Italian",
        "Price_for_two": 2124,
        "location": "Akshardham Temple",
        "distance_from_Customer_house": "1.0",
        "offers": 23,
        "alcohol": false,
        "Restaurant_open_time": 16,
        "Restaurant_close_time": 4
      },
      {
        "image": "sixth",
        "name": "Heavenly Bites",
        "rating": 5,
        "food_type": "Mediterranean",
        "Price_for_two": 1156,
        "location": "Lodhi Garden",
        "distance_from_Customer_house": "4.0",
        "offers": 18,
        "alcohol": false,
        "Restaurant_open_time": 5,
        "Restaurant_close_time": 17
      },
      {
        "image": "nine",
        "name": "Blue Lagoon Bistro",
        "rating": 5,
        "food_type": "American",
        "Price_for_two": 584,
        "location": "Qutub Minar",
        "distance_from_Customer_house": "6.0",
        "offers": 19,
        "alcohol": false,
        "Restaurant_open_time": 2,
        "Restaurant_close_time": 14
      },
      {
        "image": "fourth",
        "name": "The Seafood Shack",
        "rating": 4,
        "food_type": "American",
        "Price_for_two": 2392,
        "location": "Akshardham Temple",
        "distance_from_Customer_house": "3.0",
        "offers": 21,
        "alcohol": true,
        "Restaurant_open_time": 17,
        "Restaurant_close_time": 5
      },
      {
        "image": "First",
        "name": "Mama's Table",
        "rating": 1,
        "food_type": "Korean",
        "Price_for_two": 2068,
        "location": "Humayun's Tomb",
        "distance_from_Customer_house": "9.0",
        "offers": 7,
        "alcohol": false,
        "Restaurant_open_time": 18,
        "Restaurant_close_time": 6
      },
      {
        "image": "fifth",
        "name": "Heavenly Bites",
        "rating": 5,
        "food_type": "American",
        "Price_for_two": 1437,
        "location": "Red Fort",
        "distance_from_Customer_house": "8.0",
        "offers": 0,
        "alcohol": false,
        "Restaurant_open_time": 8,
        "Restaurant_close_time": 20
      },
      {
        "image": "sixth",
        "name": "The Gourmet Kitchen",
        "rating": 3,
        "food_type": "Mexican",
        "Price_for_two": 1399,
        "location": "Jama Masjid",
        "distance_from_Customer_house": "5.0",
        "offers": 22,
        "alcohol": false,
        "Restaurant_open_time": 17,
        "Restaurant_close_time": 5
      },
      {
        "image": "Eigth",
        "name": "Garden Eatery",
        "rating": 1,
        "food_type": "American",
        "Price_for_two": 641,
        "location": "Jama Masjid",
        "distance_from_Customer_house": "8.0",
        "offers": 5,
        "alcohol": false,
        "Restaurant_open_time": 0,
        "Restaurant_close_time": 12
      },
      {
        "image": "second",
        "name": "Chow Down Corner",
        "rating": 4,
        "food_type": "Mexican",
        "Price_for_two": 1961,
        "location": "Connaught Place",
        "distance_from_Customer_house": "9.0",
        "offers": 16,
        "alcohol": false,
        "Restaurant_open_time": 2,
        "Restaurant_close_time": 14
      },
      {
        "image": "seventh",
        "name": "Sunset Grill",
        "rating": 4,
        "food_type": "Mexican",
        "Price_for_two": 1014,
        "location": "Chandni Chowk",
        "distance_from_Customer_house": "7.0",
        "offers": 11,
        "alcohol": false,
        "Restaurant_open_time": 15,
        "Restaurant_close_time": 3
      },
      {
        "image": "Eigth",
        "name": "Blue Lagoon Bistro",
        "rating": 1,
        "food_type": "Indian",
        "Price_for_two": 772,
        "location": "Qutub Minar",
        "distance_from_Customer_house": "1.0",
        "offers": 1,
        "alcohol": true,
        "Restaurant_open_time": 21,
        "Restaurant_close_time": 9
      },
      {
        "image": "seventh",
        "name": "Spice Symphony",
        "rating": 2,
        "food_type": "Japanese",
        "Price_for_two": 2493,
        "location": "Red Fort",
        "distance_from_Customer_house": "8.0",
        "offers": 19,
        "alcohol": true,
        "Restaurant_open_time": 13,
        "Restaurant_close_time": 1
      },
      {
        "image": "third",
        "name": "Mama's Table",
        "rating": 2,
        "food_type": "Italian",
        "Price_for_two": 209,
        "location": "Red Fort",
        "distance_from_Customer_house": "5.0",
        "offers": 8,
        "alcohol": false,
        "Restaurant_open_time": 1,
        "Restaurant_close_time": 13
      },
      {
        "image": "sixth",
        "name": "Sunset Grill",
        "rating": 5,
        "food_type": "Thai",
        "Price_for_two": 1454,
        "location": "Chandni Chowk",
        "distance_from_Customer_house": "1.0",
        "offers": 22,
        "alcohol": false,
        "Restaurant_open_time": 22,
        "Restaurant_close_time": 10
      },
      {
        "image": "seventh",
        "name": "Sunset Grill",
        "rating": 2,
        "food_type": "French",
        "Price_for_two": 1843,
        "location": "Jama Masjid",
        "distance_from_Customer_house": "1.0",
        "offers": 27,
        "alcohol": false,
        "Restaurant_open_time": 13,
        "Restaurant_close_time": 1
      },
      {
        "image": "third",
        "name": "Urban Tandoor",
        "rating": 4,
        "food_type": "Indian",
        "Price_for_two": 321,
        "location": "Lotus Temple",
        "distance_from_Customer_house": "1.0",
        "offers": 20,
        "alcohol": false,
        "Restaurant_open_time": 6,
        "Restaurant_close_time": 18
      },
      {
        "image": "nine",
        "name": "Garden Eatery",
        "rating": 1,
        "food_type": "Chinese",
        "Price_for_two": 833,
        "location": "Lodhi Garden",
        "distance_from_Customer_house": "1.0",
        "offers": 7,
        "alcohol": false,
        "Restaurant_open_time": 3,
        "Restaurant_close_time": 15
      },
      {
        "image": "fourth",
        "name": "The Pasta House",
        "rating": 5,
        "food_type": "Italian",
        "Price_for_two": 1692,
        "location": "Connaught Place",
        "distance_from_Customer_house": "9.0",
        "offers": 13,
        "alcohol": false,
        "Restaurant_open_time": 6,
        "Restaurant_close_time": 18
      },
      {
        "image": "Eigth",
        "name": "Urban Tandoor",
        "rating": 4,
        "food_type": "Japanese",
        "Price_for_two": 1343,
        "location": "Chandni Chowk",
        "distance_from_Customer_house": "5.0",
        "offers": 25,
        "alcohol": false,
        "Restaurant_open_time": 15,
        "Restaurant_close_time": 3
      },
      {
        "image": "fourth",
        "name": "Garden Eatery",
        "rating": 3,
        "food_type": "Mediterranean",
        "Price_for_two": 1273,
        "location": "Humayun's Tomb",
        "distance_from_Customer_house": "5.0",
        "offers": 9,
        "alcohol": false,
        "Restaurant_open_time": 4,
        "Restaurant_close_time": 16
      },
      {
        "image": "Eigth",
        "name": "The Burger Joint",
        "rating": 1,
        "food_type": "Korean",
        "Price_for_two": 287,
        "location": "Chandni Chowk",
        "distance_from_Customer_house": "7.0",
        "offers": 24,
        "alcohol": false,
        "Restaurant_open_time": 8,
        "Restaurant_close_time": 20
      },
      {
        "image": "fifth",
        "name": "Spice Symphony",
        "rating": 5,
        "food_type": "Korean",
        "Price_for_two": 1540,
        "location": "Jama Masjid",
        "distance_from_Customer_house": "1.0",
        "offers": 6,
        "alcohol": false,
        "Restaurant_open_time": 16,
        "Restaurant_close_time": 4
      },
      {
        "image": "seventh",
        "name": "Saffron Spice",
        "rating": 2,
        "food_type": "Italian",
        "Price_for_two": 630,
        "location": "Red Fort",
        "distance_from_Customer_house": "5.0",
        "offers": 8,
        "alcohol": false,
        "Restaurant_open_time": 8,
        "Restaurant_close_time": 20
      },
      {
        "image": "nine",
        "name": "Chow Down Corner",
        "rating": 3,
        "food_type": "Italian",
        "Price_for_two": 1801,
        "location": "Jama Masjid",
        "distance_from_Customer_house": "5.0",
        "offers": 6,
        "alcohol": false,
        "Restaurant_open_time": 14,
        "Restaurant_close_time": 2
      },
      {
        "image": "third",
        "name": "The Pizza Oven",
        "rating": 5,
        "food_type": "American",
        "Price_for_two": 1497,
        "location": "Humayun's Tomb",
        "distance_from_Customer_house": "3.0",
        "offers": 28,
        "alcohol": true,
        "Restaurant_open_time": 19,
        "Restaurant_close_time": 7
      },
      {
        "image": "First",
        "name": "Saffron Spice",
        "rating": 4,
        "food_type": "Japanese",
        "Price_for_two": 2454,
        "location": "Red Fort",
        "distance_from_Customer_house": "9.0",
        "offers": 7,
        "alcohol": false,
        "Restaurant_open_time": 7,
        "Restaurant_close_time": 19
      },
      {
        "image": "third",
        "name": "Urban Tandoor",
        "rating": 5,
        "food_type": "Japanese",
        "Price_for_two": 1385,
        "location": "Jama Masjid",
        "distance_from_Customer_house": "9.0",
        "offers": 26,
        "alcohol": true,
        "Restaurant_open_time": 16,
        "Restaurant_close_time": 4
      },
      {
        "image": "third",
        "name": "Spice Symphony",
        "rating": 2,
        "food_type": "Mexican",
        "Price_for_two": 1040,
        "location": "Red Fort",
        "distance_from_Customer_house": "10.0",
        "offers": 27,
        "alcohol": true,
        "Restaurant_open_time": 19,
        "Restaurant_close_time": 7
      },
      {
        "image": "Eigth",
        "name": "Garden Eatery",
        "rating": 4,
        "food_type": "Italian",
        "Price_for_two": 1321,
        "location": "Red Fort",
        "distance_from_Customer_house": "2.0",
        "offers": 2,
        "alcohol": true,
        "Restaurant_open_time": 23,
        "Restaurant_close_time": 11
      },
      {
        "image": "First",
        "name": "Mama's Table",
        "rating": 1,
        "food_type": "Mexican",
        "Price_for_two": 409,
        "location": "Qutub Minar",
        "distance_from_Customer_house": "7.0",
        "offers": 14,
        "alcohol": false,
        "Restaurant_open_time": 6,
        "Restaurant_close_time": 18
      },
      {
        "image": "fifth",
        "name": "The Gourmet Kitchen",
        "rating": 1,
        "food_type": "Indian",
        "Price_for_two": 361,
        "location": "Connaught Place",
        "distance_from_Customer_house": "1.0",
        "offers": 8,
        "alcohol": true,
        "Restaurant_open_time": 13,
        "Restaurant_close_time": 1
      },
      {
        "image": "seventh",
        "name": "Blue Lagoon Bistro",
        "rating": 3,
        "food_type": "Mexican",
        "Price_for_two": 1222,
        "location": "Chandni Chowk",
        "distance_from_Customer_house": "3.0",
        "offers": 25,
        "alcohol": false,
        "Restaurant_open_time": 20,
        "Restaurant_close_time": 8
      },
      {
        "image": "nine",
        "name": "Garden Eatery",
        "rating": 2,
        "food_type": "Mexican",
        "Price_for_two": 279,
        "location": "Red Fort",
        "distance_from_Customer_house": "3.0",
        "offers": 9,
        "alcohol": true,
        "Restaurant_open_time": 23,
        "Restaurant_close_time": 11
      },
      {
        "image": "nine",
        "name": "The Seafood Shack",
        "rating": 1,
        "food_type": "French",
        "Price_for_two": 1575,
        "location": "Chandni Chowk",
        "distance_from_Customer_house": "9.0",
        "offers": 16,
        "alcohol": false,
        "Restaurant_open_time": 8,
        "Restaurant_close_time": 20
      },
      {
        "image": "tenth",
        "name": "Zest & Zing",
        "rating": 4,
        "food_type": "Japanese",
        "Price_for_two": 395,
        "location": "Akshardham Temple",
        "distance_from_Customer_house": "2.0",
        "offers": 18,
        "alcohol": false,
        "Restaurant_open_time": 11,
        "Restaurant_close_time": 23
      },
      {
        "image": "nine",
        "name": "Saffron Spice",
        "rating": 3,
        "food_type": "Italian",
        "Price_for_two": 2070,
        "location": "India Gate",
        "distance_from_Customer_house": "4.0",
        "offers": 15,
        "alcohol": false,
        "Restaurant_open_time": 5,
        "Restaurant_close_time": 17
      },
      {
        "image": "second",
        "name": "The Seafood Shack",
        "rating": 1,
        "food_type": "Mediterranean",
        "Price_for_two": 1348,
        "location": "Connaught Place",
        "distance_from_Customer_house": "8.0",
        "offers": 25,
        "alcohol": false,
        "Restaurant_open_time": 15,
        "Restaurant_close_time": 3
      },
      {
        "image": "First",
        "name": "Sunset Grill",
        "rating": 2,
        "food_type": "American",
        "Price_for_two": 1349,
        "location": "Chandni Chowk",
        "distance_from_Customer_house": "7.0",
        "offers": 27,
        "alcohol": false,
        "Restaurant_open_time": 23,
        "Restaurant_close_time": 11
      },
      {
        "image": "Eigth",
        "name": "Savory Street",
        "rating": 1,
        "food_type": "Japanese",
        "Price_for_two": 2485,
        "location": "India Gate",
        "distance_from_Customer_house": "7.0",
        "offers": 16,
        "alcohol": false,
        "Restaurant_open_time": 6,
        "Restaurant_close_time": 18
      },
      {
        "image": "Eigth",
        "name": "The Seafood Shack",
        "rating": 3,
        "food_type": "Mediterranean",
        "Price_for_two": 2136,
        "location": "Akshardham Temple",
        "distance_from_Customer_house": "1.0",
        "offers": 17,
        "alcohol": false,
        "Restaurant_open_time": 18,
        "Restaurant_close_time": 6
      },
      {
        "image": "tenth",
        "name": "Heavenly Bites",
        "rating": 3,
        "food_type": "Indian",
        "Price_for_two": 1034,
        "location": "Akshardham Temple",
        "distance_from_Customer_house": "8.0",
        "offers": 18,
        "alcohol": false,
        "Restaurant_open_time": 19,
        "Restaurant_close_time": 7
      },
      {
        "image": "Eigth",
        "name": "Heavenly Bites",
        "rating": 3,
        "food_type": "Italian",
        "Price_for_two": 1250,
        "location": "Humayun's Tomb",
        "distance_from_Customer_house": "8.0",
        "offers": 14,
        "alcohol": true,
        "Restaurant_open_time": 17,
        "Restaurant_close_time": 5
      },
      {
        "image": "sixth",
        "name": "Sunset Grill",
        "rating": 3,
        "food_type": "Italian",
        "Price_for_two": 1678,
        "location": "India Gate",
        "distance_from_Customer_house": "6.0",
        "offers": 5,
        "alcohol": true,
        "Restaurant_open_time": 8,
        "Restaurant_close_time": 20
      },
      {
        "image": "third",
        "name": "Sunset Grill",
        "rating": 5,
        "food_type": "Indian",
        "Price_for_two": 1106,
        "location": "Chandni Chowk",
        "distance_from_Customer_house": "9.0",
        "offers": 26,
        "alcohol": false,
        "Restaurant_open_time": 20,
        "Restaurant_close_time": 8
      },
      {
        "image": "fourth",
        "name": "The Rustic Spoon",
        "rating": 3,
        "food_type": "Italian",
        "Price_for_two": 118,
        "location": "Akshardham Temple",
        "distance_from_Customer_house": "2.0",
        "offers": 13,
        "alcohol": false,
        "Restaurant_open_time": 20,
        "Restaurant_close_time": 8
      },
      {
        "image": "Eigth",
        "name": "Zest & Zing",
        "rating": 4,
        "food_type": "Thai",
        "Price_for_two": 1067,
        "location": "Akshardham Temple",
        "distance_from_Customer_house": "6.0",
        "offers": 12,
        "alcohol": false,
        "Restaurant_open_time": 19,
        "Restaurant_close_time": 7
      },
      {
        "image": "First",
        "name": "Urban Tandoor",
        "rating": 5,
        "food_type": "American",
        "Price_for_two": 2185,
        "location": "Connaught Place",
        "distance_from_Customer_house": "5.0",
        "offers": 10,
        "alcohol": false,
        "Restaurant_open_time": 5,
        "Restaurant_close_time": 17
      },
      {
        "image": "seventh",
        "name": "Urban Tandoor",
        "rating": 2,
        "food_type": "Korean",
        "Price_for_two": 1033,
        "location": "Lotus Temple",
        "distance_from_Customer_house": "2.0",
        "offers": 29,
        "alcohol": true,
        "Restaurant_open_time": 10,
        "Restaurant_close_time": 22
      },
      {
        "image": "sixth",
        "name": "Savory Street",
        "rating": 2,
        "food_type": "Chinese",
        "Price_for_two": 331,
        "location": "Akshardham Temple",
        "distance_from_Customer_house": "7.0",
        "offers": 17,
        "alcohol": false,
        "Restaurant_open_time": 17,
        "Restaurant_close_time": 5
      },
      {
        "image": "tenth",
        "name": "The Burger Joint",
        "rating": 1,
        "food_type": "Thai",
        "Price_for_two": 1300,
        "location": "Akshardham Temple",
        "distance_from_Customer_house": "1.0",
        "offers": 20,
        "alcohol": false,
        "Restaurant_open_time": 16,
        "Restaurant_close_time": 4
      },
      {
        "image": "fifth",
        "name": "Chow Down Corner",
        "rating": 2,
        "food_type": "Mexican",
        "Price_for_two": 626,
        "location": "Lotus Temple",
        "distance_from_Customer_house": "7.0",
        "offers": 26,
        "alcohol": true,
        "Restaurant_open_time": 21,
        "Restaurant_close_time": 9
      },
      {
        "image": "sixth",
        "name": "The Gourmet Kitchen",
        "rating": 2,
        "food_type": "American",
        "Price_for_two": 928,
        "location": "Akshardham Temple",
        "distance_from_Customer_house": "10.0",
        "offers": 27,
        "alcohol": false,
        "Restaurant_open_time": 17,
        "Restaurant_close_time": 5
      },
      {
        "image": "nine",
        "name": "Urban Tandoor",
        "rating": 4,
        "food_type": "Chinese",
        "Price_for_two": 2329,
        "location": "Lodhi Garden",
        "distance_from_Customer_house": "8.0",
        "offers": 7,
        "alcohol": true,
        "Restaurant_open_time": 16,
        "Restaurant_close_time": 4
      },
      {
        "image": "fifth",
        "name": "Sunset Grill",
        "rating": 5,
        "food_type": "Mediterranean",
        "Price_for_two": 1460,
        "location": "Qutub Minar",
        "distance_from_Customer_house": "7.0",
        "offers": 5,
        "alcohol": false,
        "Restaurant_open_time": 22,
        "Restaurant_close_time": 10
      },
      {
        "image": "Eigth",
        "name": "Saffron Spice",
        "rating": 5,
        "food_type": "Mexican",
        "Price_for_two": 930,
        "location": "India Gate",
        "distance_from_Customer_house": "2.0",
        "offers": 19,
        "alcohol": false,
        "Restaurant_open_time": 7,
        "Restaurant_close_time": 19
      },
      {
        "image": "fifth",
        "name": "The Burger Joint",
        "rating": 5,
        "food_type": "Korean",
        "Price_for_two": 1957,
        "location": "Connaught Place",
        "distance_from_Customer_house": "8.0",
        "offers": 22,
        "alcohol": false,
        "Restaurant_open_time": 18,
        "Restaurant_close_time": 6
      },
      {
        "image": "fourth",
        "name": "Zest & Zing",
        "rating": 4,
        "food_type": "Korean",
        "Price_for_two": 1847,
        "location": "Humayun's Tomb",
        "distance_from_Customer_house": "5.0",
        "offers": 21,
        "alcohol": false,
        "Restaurant_open_time": 14,
        "Restaurant_close_time": 2
      },
      {
        "image": "fifth",
        "name": "Chow Down Corner",
        "rating": 3,
        "food_type": "French",
        "Price_for_two": 1929,
        "location": "Akshardham Temple",
        "distance_from_Customer_house": "4.0",
        "offers": 14,
        "alcohol": false,
        "Restaurant_open_time": 13,
        "Restaurant_close_time": 1
      },
      {
        "image": "nine",
        "name": "Spice Symphony",
        "rating": 2,
        "food_type": "Chinese",
        "Price_for_two": 2331,
        "location": "Akshardham Temple",
        "distance_from_Customer_house": "1.0",
        "offers": 25,
        "alcohol": false,
        "Restaurant_open_time": 14,
        "Restaurant_close_time": 2
      },
      {
        "image": "Eigth",
        "name": "Heavenly Bites",
        "rating": 1,
        "food_type": "Thai",
        "Price_for_two": 776,
        "location": "Lotus Temple",
        "distance_from_Customer_house": "4.0",
        "offers": 28,
        "alcohol": false,
        "Restaurant_open_time": 20,
        "Restaurant_close_time": 8
      }
    ]
    


 function getrestaurant(restaurants){

  const root = document.getElementById('root');
       
    restaurants.forEach(restaurant =>{

        //create a card
        //1:image
        //2:card_content
             //i:card_header(Name and rating)
             //ii:Card_footer (Food_type and price)
             //iii:Card_location(Restaurant Location,user distance)




        //creat a card
        const card = document.createElement('div');
        card.classList.add('card');


        //creat image
        const image = document.createElement('img');
        image.src = `Images/${restaurant.image}.jpg`;
        
        //card-content
         const Card_content = document.createElement('div');
         Card_content.classList.add('card_content');

         //card header
         const Card_header = document.createElement('div');
         Card_header.classList.add('card-header');


         const h3 = document.createElement('h3');
         h3.textContent = restaurant.name;

         const rate = document.createElement('span');
         rate.textContent = "Rating:" + restaurant.rating;
         rate.classList.add('rating');


         Card_header.appendChild(h3);
         Card_header.appendChild(rate);

         
         //card footer
         const Card_footer = document.createElement('div');
         Card_footer.classList.add('card-footer');

         const food = document.createElement('span');
         food.textContent = restaurant.food_type;

         const price = document.createElement('span');
         price.textContent = "₹"+restaurant.Price_for_two;

         Card_footer.appendChild(food);
         Card_footer.appendChild(price);

         //card location
         const Card_location = document.createElement('div');
         Card_location.classList.add('card-location');


         const location  = document.createElement('span');
         location.textContent = restaurant.location;

         const distance = document.createElement('span');
         distance.textContent = restaurant.distance_from_Customer_house+"km";


         Card_location.appendChild(location);
         Card_location.appendChild(distance);


         Card_content.appendChild(Card_header);
         Card_content.appendChild(Card_footer);
         Card_content.appendChild(Card_location);


             

         card.appendChild(image);
         card.appendChild(Card_content);


         root.appendChild(card);
    });
 }


getrestaurant(restaurants)


document.getElementById("Alcohol").addEventListener('click',()=>{

  const result = restaurants.filter((obj)=>obj.alcohol);
  document.getElementById('root').replaceChildren() ;
  getrestaurant(result);

})

document.getElementById("Rating").addEventListener('click',()=>{

  const result = restaurants.filter((obj)=>obj.rating>4.5);
  document.getElementById('root').replaceChildren() ;
  getrestaurant(result);

})

document.getElementById('Filters').addEventListener('click',()=>{
    document.getElementById("filterPopup").classList.remove("hidden");
})


document.getElementById('applyFilter').addEventListener('click',()=>{

  const element = document.querySelector('input[name="filterOption"]:checked');
  const answer = element.value;

 if(answer==="rating"){
     restaurants.sort((a,b)=>b.rating-a.rating);
 }
else if(answer==="highLow"){
  restaurants.sort((a,b)=>b.Price_for_two-a.Price_for_two);
}
else if(answer==="costLowHigh"){
  restaurants.sort((a,b)=>a.Price_for_two-b.Price_for_two);
}
else if(answer="distance"){
  restaurants.sort((a,b)=>a.distance_from_Customer_house-b.distance_from_Customer_house);
}

document.getElementById('root').replaceChildren();
document.getElementById("filterPopup").classList.add("hidden");
getrestaurant(restaurants);



})