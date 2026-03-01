let quotes = [
    {
        text: "Be yourself; everyone else is already taken.",
        author: "~ Oscar Wilde ~"
    },
    {
        text: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
        author: "~ Winston Churchill ~"
    },
    {
        text: "So many books, so little time.",
        author: "~ Frank Zappa ~"
    },
    {
        text: "You only live once, but if you do it right, once is enough.",
        author: "~ Mae West ~"
    },
    {
        text: "Be the change that you wish to see in the world.",
        author: "~ Mahatma Gandhi ~"
    }
];

let btn = document.getElementById("btn");
let quote = document.getElementById("quote");
let author = document.getElementById("author");

btn.addEventListener("click", function () {
    let randomIndex = Math.floor(Math.random() * quotes.length);
    quote.textContent = `"${quotes[randomIndex].text}"`;
    author.textContent = `${quotes[randomIndex].author}`;
});