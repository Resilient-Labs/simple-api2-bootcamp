// When the button is clicked, run the function getKanyeQuote
document.querySelector('button').addEventListener('click', getKanyeQuote);

function getKanyeQuote() {
    // This is the API URL that gives us a random Kanye quote
    const url = "https://api.kanye.rest/"; // this "https://api.kanye.rest/${inputQuote};" is wrong bc "https://api.kanye.rest/"does not require an input. this does not require any user input, user will simply be getting a randomized kanye quote.

    // Use fetch() to request data from the API
    fetch(url)
        .then(res => res.json()) // Convert the response into JSON format
        .then(data => {  
            console.log(data); // Log the API response to see what it looks like

            document.getElementById('brand').textContent = `"${data.quote}"`; 
        })
        .catch(err => {
            console.log(`Error: ${err}`);
        });
}

