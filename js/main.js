const button = document.querySelector('button')
const url = 'https://www.themealdb.com/api/json/v1/1/random.php'

document.querySelector('.recipe').innerText = ''
document.querySelector('.video').innerText = ''

button.addEventListener('click', () => {


    fetch(url) //Make sure to include to search for date
    .then(res => res.json()) // parse response as JSON
    .then(data => {
        // console.log(data.meals[0])
        document.querySelector('.mealTitle').innerHTML = data.meals[0].strMeal
        document.querySelector('img').src = data.meals[0].strMealThumb
        document.querySelector('p').innerHTML = `${data.meals[0].strArea} - ${data.meals[0].strCategory}`
        
        document.querySelector('.instructionsTitle').innerHTML = 'Instructions'
        document.querySelector('.instructions').innerHTML = data.meals[0].strInstructions

        document.querySelector('.recipe').innerText = 'Recipe'
        document.querySelector('.video').innerText = 'Video'

        document.querySelector('.recipe').href = data.meals[0].strSource
        document.querySelector('.video').href = data.meals[0].strYoutube
    })
    .catch(err => {
        console.log(`error ${err}`)
    })
})