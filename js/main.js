const getWordBtn = document.querySelector('#getWordBtn');

getWordBtn.addEventListener('click', getWord);

function getWord(){
    let enterWord = document.querySelector('#enterWord').value;
    let showWord = document.querySelector('#showWord');
    let showDefinition = document.querySelector('#showDefinition');

    let url = `https://api.dictionaryapi.dev/api/v2/entries/en/${enterWord}`;
    fetch(url)
        .then(res => {
            if(!res.ok){
                throw Error("Can't display the requested response")
            }
            return res.json()
        })
        .then(data => {
            console.log(data)
            showWord.innerText = data[0].word;
            showDefinition.innerText = data[0].meanings[0].definitions[0].definition;
        })
        .catch(err => {
            console.log(err);
        })

}