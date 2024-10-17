document.querySelector('button').addEventListener('click',dumbQuote);

function dumbQuote(){
const url="https://api.tronalddump.io/random/quote"
fetch(url)
  .then(response => response.json())
  .then(data => {
    console.log(data)
    console.log(data.value)

    document.querySelector('p').textContent=`"${data.value}"`
  })
  .catch(error => {
    console.error('Error fetching the data:', error)
  });
}