const quotes = [
    "anaaa",
    "banaaaa",
    "caaaaat",
    "sachin",
    "harivansh",
    "radha vallabh",
    "naam priya",
];
const button = document.querySelector('button');
const quote = document.querySelector('h1');

button.addEventListener('click',()=>{
    const index = Math.floor(Math.random()*8);
   quote.textContent = quotes [index];
});