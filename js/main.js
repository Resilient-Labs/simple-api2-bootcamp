document.querySelector("button").addEventListener("click", checkNativeLand)

function checkNativeLand() {
    let latitude = document.querySelector(".latitude").value
    let longitude = document.querySelector(".longitude").value
    const url = `https://native-land.ca/api/index.php?maps=languages&position=${latitude},${longitude}&key=KRHha2Cxj4eozhrKkzcV-`
    proxyUrl = 'https://api.allorigins.win/get?url=' + encodeURIComponent(url);

    fetch(proxyUrl)
        .then(res => res.json())
        .then(data => {
            console.log(data)
            const parsedContents = JSON.parse(data.contents)
            let name = parsedContents[0].properties.Name
            document.querySelector("h2 span").innerText = name
        })
    .catch(err => {
        console.log(`error ${err}`)
    });
}

/* From Erica 
const url = 'https://buddha-api.com/api/random';
const 

proxyUrl = 'https://api.allorigins.win/get?url=' + encodeURIComponent(url);
*/