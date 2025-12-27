document.querySelector('button').addEventListener('click', getDog)

function getDog () {
const url =  "https://dogapi.dog/api/v2/facts"
fetch (url)
    .then (res => res.json ())
    .then (data => {
        console.log(data);
        document.querySelector('h3').innerText = data.data[0].attributes.body
    })
    .catch (error => {
        console.log(`error ${error}`);
    }) 

}