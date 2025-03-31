async function initializeCards() {
 try{
    // Get a new deck
    const deckResponse = await fetch('https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1');
    const deck = await deckResponse.json();
    
    // Draw 36 cards
    const cardsResponse = await fetch(`https://deckofcardsapi.com/api/deck/${deck.deck_id}/draw/?count=36`);
    const cards = await cardsResponse.json();
    
    const ul = document.querySelector('ul');
    
    // Create card elements
    cards.cards.forEach((card, index) => {
      const li = document.createElement('li');
      li.className = `sides-${index + 1}`;
      
      const front = document.createElement('div');
      front.className = 'front';
      front.style.backgroundImage = `url(${card.image})`;
      
      const back = document.createElement('div');
      back.className = 'back';
      back.style.backgroundImage = 'url(https://deckofcardsapi.com/static/img/back.png)';
      
      li.appendChild(front);
      li.appendChild(back);
      ul.appendChild(li);
    });
} catch (error){console.error('Error loading cards:', error)}
  }
// Initialize when page loads
document.addEventListener('DOMContentLoaded', initializeCards);