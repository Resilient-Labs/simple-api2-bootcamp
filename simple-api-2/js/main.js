document.querySelector('button').addEventListener('click', getHistory)    


function getHistory(){

    const historyEvent =  document.querySelector('input').value
   
    const apiKey = '0tHj+S4vc1MB63o6bQVHRw==e2NEFPOhTwG3Em9S'
    const url = `https://api.api-ninjas.com/v1/historicalevents?text=${historyEvent}`
  
          fetch(url, {
            headers: {
                "X-Api-Key": apiKey // Include the API key in the Authorization header inside the fetch parameter
            }
        }) 
          .then(res => res.json()) 
          .then(data => { 
              console.log(data)

        const factsList = document.querySelector('#factsUl');
            //clear previous events
        factsList.innerText = ''    

        // Iterate through the events and display all details
        data.forEach((event) => {
            const listItem = document.createElement('li');
            listItem.innerText = `Year: ${event.year}, Month: ${event.month}, Day: ${event.day}, Event: ${event.event}`;
            factsList.appendChild(listItem);
            });

        })
         .catch(err =>{ 
              console.log(`error ${err}`)
          });  
}
