document.querySelector('button').addEventListener('click',()=>{

  const location = document.getElementById('cityInput').value;
  
  function updateTemp(data){
   const element = document.getElementById('weatherInfo');
   element.innerHTML = `Today's Temperature: ${data.current.temp_c}`;
  }

 const prom = fetch(`http://api.weatherapi.com/v1/current.json?key=93d63e0b89a84debb17194606252201&q=${place}&aqi=yes`)

 prom
.then((response)=>response.json())
.then((data)=>updateTemp(data));

});