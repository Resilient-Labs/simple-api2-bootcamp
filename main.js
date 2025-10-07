// working off of my complex-api- one, weather api and the cocktails recipe api and reverse engineering by plugging and play for this project

//Call
const userInput = document.querySelector('#pokemon');
const descriptionDiv = document.querySelector('.description');
const getPokemonButton = document.querySelector('button');
getPokemonButton.addEventListener('click', getPokemon);
const resetBtn = document.querySelector('#resetBtn');
resetBtn.addEventListener('click', reset);

//API's Used
const url = 'https://pokeapi.co/api/v2/pokemon/';

//Function
async function getPokemon() {
  const userInputValue = userInput.value.toLowerCase().trim(); // don't want the api call to fail if they type it a different way
  const apiReqUrl = url + userInputValue; // we ask her browser can you go to this url and grab whatever I'm asking
  // use below as a template and what changes is what we do with the data
  const options = {
    method: "GET",
  };
  try {
    const response = await fetch(apiReqUrl, options);
    const result = await response.json();
    descriptionDiv.innerText = "";

    const { name, sprites, types, abilities } = result;
    const pokemonTypeName = types[0].type.name;
    const pokemonAbilitiesName = abilities[0].ability.name;
    const pokemonCard = document.createElement("div");
    const pokemonName = document.createElement("h2");
    const pokemonType = document.createElement("h3");
    const pokemonAbilities = document.createElement("h3");
    const pokemonImage = document.createElement("img");

    pokemonName.innerText = name;
    pokemonType.innerText = `Type: ${pokemonTypeName}`;
    pokemonAbilities.innerText = `Ability: ${pokemonAbilitiesName}`;
    pokemonImage.src = sprites.front_default;
    pokemonCard.appendChild(pokemonImage);
    pokemonCard.appendChild(pokemonName);
    pokemonCard.appendChild(pokemonType);
    pokemonCard.appendChild(pokemonAbilities);
    descriptionDiv.appendChild(pokemonCard);

    console.log(result);
  } catch (error) {
    console.error(error);
  }
}
function reset() {
    userInput.value =  '';  
    descriptionDiv.innerText = '';
}






//SOURCES
//Worked on with Maureen Zitouni RC 2025B and used NASA project and weather app I worked on with Ryan Hernandez-French RC Alum as template
//referenced @Leon Noel Lecture, @mdn @dcode https://www.youtube.com/watch?v=X6MFUagtKiQ