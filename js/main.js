document.querySelector('#first').addEventListener('click', getData)


async function getData() {
  const url = "https://dog.ceo/api/breeds/image/random";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();

    document.querySelector('div').innerHTML += `<img src=${result.message}>`
  } catch (error) {
    console.error(error.message);
  }
}
