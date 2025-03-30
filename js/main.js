let url = `https://whoa.onrender.com/whoas/random`

document.querySelector('button').addEventListener('click', getWhoa)
document.getElementById('more').addEventListener('click', getMoreWhoa)


function getWhoa() {
    document.querySelector('section').classList.add('hidden')
    fetch(url)
    .then(res => res.json())
    .then(data => {
        console.log(data)
        document.getElementById('quote').innerText = `"${data[0].full_line}"`
        document.getElementById('movie').innerText = `Movie: ${data[0].movie}`
        document.querySelector('img').src = data[0].poster
        document.querySelector('audio').src = data[0].audio
        document.getElementById('movie').innerText = `Movie: ${data[0].movie}`
        document.getElementById('release_date').innerText = `Release Date: ${data[0].release_date}`
        document.getElementById('director').innerText = `Movie director: ${data[0].director}`
        document.getElementById('character').innerText = `Keanu's character: ${data[0].character}`
        document.getElementById('total_whoas_in_movie').innerText = `Total whoas in movie: ${data[0].total_whoas_in_movie}`
        document.getElementById('more').classList.remove('hidden')

    })
}

function getMoreWhoa() {
    document.querySelector('section').classList.remove('hidden')
}