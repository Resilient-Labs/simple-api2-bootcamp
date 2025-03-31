document.getElementById("button").addEventListener('click', getCatFact);

function getCatFact() {
  const url = 'https://catfact.ninja/fact';  // API endpoint for a random cat fact
  
  fetch(url)
    .then(res => res.json())
    .then(data => {
      console.log(data);  // Check if you receive the correct data
      document.getElementById('responseText').innerText = data.fact;  // Display the cat fact
    })
    .catch(err => {
      console.error('Error:', err);
      document.getElementById('responseText').innerText = "Oops! Something went wrong.";
    });
}


