class LeetHackerNews {
    constructor() {
        this.entryArr = [];

        this.leetDictionary = {
            'A': '4',
            'a': '4',
            'E': '3',
            'e': '3',
            'I': '1',
            'i': '1',
            'L': '1',
            'l': '1',
            'O': '0',
            'o': '0',
            'S': '5',
            's': '5',
            'T': '7',
            't': '7'
        }
        this.translation = "leet" // or binary

        this.entrySection = document.querySelector(".entry-section");
        this.entryTemplate = document.querySelector(".entry-template");
        this.leetButton = document.querySelector("#leet-button");
        this.binaryButton = document.querySelector("#binary-button");

        this.leetButton.addEventListener("click", this.switchTranslation.bind(this, "leet"));
        this.binaryButton.addEventListener("click", this.switchTranslation.bind(this, "binary"));

        this.getStoryIds()
        .then(ids => {
            ids.forEach(id => {
                this.getStory(id)
            })
            this.translateAllEntries();
        })
    }

    getStoryIds() {
        return fetch("https://hacker-news.firebaseio.com/v0/topstories.json")
        .then(res => res.json())
        .then(data =>  data.slice(0, 10));
    }
    
    getStory(id) {
        fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)
        .then(res => res.json())
        .then(data => {
            this.createEntryElement(data.title, data.by, data.url);
        });    
    }

    createEntryElement(title, author, url) {
        const entryElement = this.entryTemplate.cloneNode(true);
        entryElement.classList.remove("entry-template");
        this.entrySection.append(entryElement);
        
        const entry = {
            element: entryElement,
            title,
            author,
            url            
        }
        this.entryArr.push(entry);
        this.translateEntry(entry);

        entryElement.querySelector(".url").href = url;
    }

    translateEntry(entry) {
        const titleElement = entry.element.querySelector(".title");
        const authorElement = entry.element.querySelector(".author");
        const urlElement = entry.element.querySelector(".url");

        if (this.translation === "leet") {
            titleElement.innerText = this.leetTranslate(entry.title);
            authorElement.innerText = this.leetTranslate(`By: ${entry.author}`);
            urlElement.innerText = this.leetTranslate(entry.url);    
        }
        else if (this.translation === "binary") {
            titleElement.innerText = this.binaryTranslate(entry.title);
            authorElement.innerText = this.binaryTranslate(`By: ${entry.author}`);
            urlElement.innerText = this.binaryTranslate(entry.url);    
        }

    }

    translateAllEntries() {
        this.entryArr.forEach(entry => {
            this.translateEntry(entry);
        })
    }

    leetTranslate(str) {
        let strArr = str.split("");
        strArr = strArr.map(char => this.leetDictionary[char] !== undefined ? this.leetDictionary[char] : char);
        return strArr.join("");
    }

    binaryTranslate(str) {
        let strArr = str.split("");
        strArr = strArr.map(char => char.charCodeAt(0).toString(2));
        return strArr.join("");
    }

    switchTranslation(translation) {
        if (this.translation == translation) return;

        if (translation === "leet") {
            this.leetButton.classList.add("inverted");
            this.binaryButton.classList.remove("inverted");
        }
        else if (translation === "binary") {
            this.binaryButton.classList.add("inverted");
            this.leetButton.classList.remove("inverted");
        }

        this.translation = translation;
        this.translateAllEntries();
    }
}

const leetHackerNews = new LeetHackerNews();