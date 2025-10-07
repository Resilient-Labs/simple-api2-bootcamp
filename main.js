//Goal: Display data returned from an api

//Adding event listener on the click button to allow the user find holidays
//Creating function out of the click button
//Assigning variable to the input tag
//fetching information sent from the API through json
//catching the errors that might may happen

document.querySelector("button").addEventListener("click", findHolidays)

 function findHolidays(){
    const date = document.querySelector('input').value
     const api = `https://holidays.abstractapi.com/v1/?api_key=b8bb0ae20d86472c9c9bf427cf642839&country=US&year=${date.split("-")[0]}&month=${date.split("-")[1]}&day=${date.split("-")[2]}`

     fetch(api)
     .then(res => res.json())
     .then(data =>{
        console.log(data)
        document.querySelector('#holidays').innerText = `${data[0].name}`
        console.log(data.name)
        console.log(data[0].name)
     })
     .catch(error => console.error(error));
//     console.log(date.split("-"))
//       {date.split("-")[0]}&date.split("-")[1]&date.split("-")[2]
  
 }
 


  


