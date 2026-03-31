let box = document.getElementById('neueListe'); 
let displayArea = document.getElementById('displayArea');

box.addEventListener('click', () => {
    const userInput = prompt("Was soll die neue Aufgabe sein ?")

    if(userInput !== null && userInput.trim() !== ""){
        let zeile = document.createElement('div');
        zeile.className = 'liste'

        let haken = document.createElement('input');
        haken.type = 'checkbox';
        haken.style.marginRight = "15px";

        let textKnoten = document.createTextNode(userInput);

        let textSpan = document.createElement('span');
        textSpan.textContent = userInput;

        let loeschBtn = document.createElement('button');
        loeschBtn.textContent = 'X';
        loeschBtn.style.marginLeft = "10px";
        loeschBtn.style.color = "bisque";
        loeschBtn.style.cursor = "pointer";
        
        loeschBtn.onclick = function() {
            zeile.remove(); 
        };

        zeile.appendChild(haken);
        zeile.appendChild(textSpan); 
        zeile.appendChild(loeschBtn);
                
        displayArea.appendChild(zeile);
    }
})