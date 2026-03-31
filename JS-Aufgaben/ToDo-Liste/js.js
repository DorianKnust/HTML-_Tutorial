let box = document.getElementById('neueListe'); 
let displayArea = document.getElementById('displayArea');
let allLists = document.getElementById('allLists'); 

box.addEventListener('click', () => {
    const userInput = prompt("Wie soll die neue Liste heißen? ")

    if(userInput !== null){
        const newEntry = document.createElement('li');
        newEntry.classList.add('entry');
        newEntry.textContent = userInput; 
        displayArea.appendChild(newEntry);
    }
})

allLists.addEventListener('click', () => {
    
})