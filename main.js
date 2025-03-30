// get quote once button is clicked

document.querySelector('button').addEventListener('click', getQuote);

let lastQuote = ""

function getQuote() {      //added template literals because the url was fetching the same quote repeatedly
  const url = `https://api.allorigins.win/raw?url=https://buddha-api.com/api/random&timestamp=${new Date().getTime()}` 

  fetch(url)
    .then(response => response.json())
    .then(data => {
      console.log(data);

      if (data.text !== lastQuote) { // is it a new quote?
        document.querySelector('.name').innerText = data.byName 
        document.querySelector('img').src = data.byImage 
        document.querySelector('.quote').innerText = data.text
        lastQuote = data.text; // pull a new quote
      } else {
        getQuote(); // change the quote if it comes up agaain 
      }
    })
    .catch(error => {
      document.querySelector('.quote').innerText = "Try again!"
    });
}


