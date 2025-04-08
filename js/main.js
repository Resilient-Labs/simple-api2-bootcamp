//Get jokes from joke api and place the photo in the DOM

fetch("https://official-joke-api.appspot.com/random_ten")
.then(res => res.json()) //parse response as JSON
.then(data => {
  console.log(data)
  let firstJoke = data[0];
  let setup = firstJoke.setup;
  // setup = data[0].setup << property 
  let punchLine = firstJoke.punchline;
  // punchLine = data[0].punchline << property 
  document.querySelector('#punchLine').innerHTML = punchLine
  document.querySelector('#setup').innerHTML = setup
  //  document.querySelector('#setup').innerHTML = data[0].setup

})

.catch (err => {
  console.log(`error ${err}`)
});


/* for (let i = 0; i < data.length; i++) {
  console.log(data[i])
} */




