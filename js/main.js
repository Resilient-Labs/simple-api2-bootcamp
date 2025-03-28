// document.querySelector('button').addEventListener('click', estMBTA)

// function estMBTA(){
//     let inputDate = document.querySelector('input').value;
//     const apiKey = "0299d76b368249efbc43ded11164e3ff"
//     const stopId = inputDate ||

//     const url = `https://api-v3.mbta.com/predictions?filter[stop]=${stopId}&api_key=${apiKey}`; 

//     fetch(url)
//         .then(res => res.json())
//         .then(data => {
//             console.log(data)

//             const firstPrediction = data.data[0]; 
//                 document.querySelector('p').innerText = firstPrediction.attributes.status
//                 document.querySelector('h2').innerText = firstPrediction.attributes.arrival_time
//                 document.querySelector('h3').innerText = firstPrediction.attributes.departure_time
//                 document.querySelector('h4').innerText = firstPrediction.attributes.departure_time           
//         })
//         .catch(err => {
//             console.log(`Error: ${err}`);
//             alert( "Route not found, try again :)")
//             });
// }


// document.querySelector('button').addEventListener('click', estMBTA);

// function estMBTA() {
//     let inputDate = document.querySelector('input').value;
//     const apiKey = "0299d76b368249efbc43ded11164e3ff";
//     const stopId = inputDate || 'place-north'; // Use input or default
//     const url = `https://api-v3.mbta.com/predictions?filter[stop]=${stopId}&api_key=${apiKey}`;

//     fetch(url)
//         .then(res => res.json())
//         .then(data => {
//             console.log(data);

//             if (data.data && data.data.length > 0) {
//                 const firstPrediction = data.data[0]; // Get the first prediction

//                 document.querySelector('p').innerText = firstPrediction.attributes.status || "N/A";
//                 document.querySelector('h2').innerText = firstPrediction.attributes.arrival_time || "N/A";
//                 document.querySelector('h3').innerText = firstPrediction.attributes.departure_time || "N/A";
//                 document.querySelector('h4').innerText = firstPrediction.attributes.direction_id === 0 ? "Outbound" : "Inbound";

//             } else {
//                 document.querySelector('p').innerText = "No predictions found for this stop.";
//                 document.querySelector('h2').innerText = "";
//                 document.querySelector('h3').innerText = "";
//                 document.querySelector('h4').innerText = "";

//             }
//         })
//         .catch(err => {
//             console.error("Error fetching predictions:", err);
//             document.querySelector('p').innerText = "Error fetching predictions.";
//             document.querySelector('h2').innerText = "";
//             document.querySelector('h3').innerText = "";
//             document.querySelector('h4').innerText = "";
//             alert("Error fetching data. Please check the console for details.");
//         });
// }

document.querySelector('button').addEventListener('click', cuddleCat);

function cuddleCat(){
    let apiKey = "live_yskJdvHTwJtoIGFbA54YYpmYg2kyZjEinuyzLj2q3GjTqpMsZPP6r6tBp1vVcLw8"
    let url = `https://api.thecatapi.com/v1/images/search?api_key=${apiKey}`

    fetch(url)
        .then (res => res.json())
        .then (data => {
            console.log(data)
            document.querySelector('img').src = data[0].url; 
        })
        .catch(err => {
            console.log(`error ${err}`)
        });
}
