
// make a wine page where users can the kind of wine they want
// use a drop down menu



const wines = document.getElementById('wines')
let winedata;
const requestOptions = {
  method: "GET",
  redirect: "follow"
};

//create a variable to store wine data 

fetch("https://api.sampleapis.com/wines/reds", requestOptions)
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
    winedata = data
  })
  .catch((error) => console.error(error));



wines.addEventListener(("change"), () => {
  // take the wine data use the find function which determines the first matching result. The match function takes the name of the wine from the data (user's selected wine choice)
  const wine = winedata.find(w => w.wine.includes(wines.value))
  console.log(wine);
  const dataDiv = document.getElementById("data");
  dataDiv.innerText = wine.winery
  const img = document.querySelector("img");
  img.src = wine.image
})



//   completed with the help of Fullstack Engineer: Taariq Elliot during DevFest and Michael Kazin



