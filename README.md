# Naruto Character Lookup

Search for your favorite Naruto characters and learn about their jutsu techniques and family background. Just type in a character name and see their information displayed instantly.

## What This Does

This web app lets you search for characters from the Naruto anime series. When you search for someone like "Naruto" or "Sasuke", you'll see:

- A picture of the character
- Their full name
- Information about their parents (or if they're an orphan)
- A list of their jutsu (special ninja techniques)

## How to Use It

1. Open `index.html` in your web browser
2. Type a character name in the search box (try "naruto", "sasuke", or "kakashi")
3. Click the "Search" button
4. See the character's info appear on the page

That's it! No installation needed since this runs entirely in your browser.

## What I Used

This project uses the Dattebayo API, which is a free public API with information about Naruto characters. The frontend is built with plain HTML, CSS, and JavaScript - no frameworks or libraries needed.

The styling includes a background image and responsive design so it works on phones, tablets, and desktops.

## How It Works

When you type a name and click search:

1. Your input gets sent to the Dattebayo API
2. The API returns data about that character
3. The app displays their image, name, and family info
4. It shows up to 10 of their jutsu techniques
5. Each new search clears out the previous results

The app handles different family situations too. If a character has both parents, it shows both names. If they only have one parent listed, it shows "Unknown" for the other. And if they have no parents in the database, it displays that they're an orphan.

## Files in the Project

- `index.html` - The main page with the search box
- `js/main.js` - Handles the API call and displays the results
- `css/style.css` - All the styling and responsive design
- `back.jpeg` - Background image for the page

## Responsive Design

The page adapts to different screen sizes:
- **Desktop**: Full layout with large images and text
- **Tablet**: Adjusted layout with medium-sized elements  
- **Mobile**: Compact design that's easy to use on phones

## Characters You Can Search

Try searching for popular characters like:
- Naruto Uzumaki
- Sasuke Uchiha
- Sakura Haruno
- Kakashi Hatake
- Itachi Uchiha
- Hinata Hyuga
- Rock Lee
- Gaara

## Things I Might Add

- A dropdown of popular characters to choose from
- Display more character details (rank, village, age)
- Show multiple characters if the search has several results
- Add the character's chakra nature types
- Include information about their teammates and senseis

## Note About the API

The Dattebayo API is hosted on Render's free tier, so the first search might take a few seconds while the server wakes up. After that, searches should be faster.

---

Built to practice working with external APIs and displaying dynamic content.
