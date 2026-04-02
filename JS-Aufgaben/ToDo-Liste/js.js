let appData = {}; 
let aktuelleListe = null;

const btnNeueListe = document.getElementById('btnNeueListe');
const btnNeueAufgabe = document.getElementById('btnNeueAufgabe');
const alleListenLinks = document.getElementById('alleListenLinks');
const displayArea = document.getElementById('displayArea');
const aktuelleListeTitel = document.getElementById('aktuelleListeTitel');

btnNeueListe.addEventListener('click', () => {
    const name = prompt("Wie soll die neue Liste heißen?");
    if (name && !appData[name]) {
        appData[name] = []; 
        renderListenMenue();
    }
});

function renderListenMenue() {
    alleListenLinks.innerHTML = "";
    for (let listenName in appData) {
        const li = document.createElement('li');
        li.textContent = listenName;
        if (listenName === aktuelleListe) li.classList.add('active');

        li.onclick = () => {
            aktuelleListe = listenName;
            renderListenMenue();
            renderAufgaben();
        };
        alleListenLinks.appendChild(li);
    }
}

function renderAufgaben() {
    displayArea.innerHTML = "";
    if (!aktuelleListe) return;

    aktuelleListeTitel.textContent = "Liste: " + aktuelleListe;
    btnNeueAufgabe.style.display = "block";

    appData[aktuelleListe].forEach((aufgabeObjekt, index) => {
        let zeile = document.createElement('div');
        zeile.className = 'liste';

        let haken = document.createElement('input');
        haken.type = 'checkbox';
        haken.style.marginRight = "15px";
        haken.checked = aufgabeObjekt.erledigt; 
        
        let textSpan = document.createElement('span');
        textSpan.textContent = aufgabeObjekt.text;
        if (aufgabeObjekt.erledigt) {
            textSpan.classList.add('erledigt');
        }

        haken.onchange = () => {
            aufgabeObjekt.erledigt = haken.checked; 
            renderAufgaben(); 
        };

        let loeschBtn = document.createElement('button');
        loeschBtn.textContent = 'X';
        loeschBtn.style.marginLeft = "10px";
        loeschBtn.style.color = "bisque";
        loeschBtn.style.backgroundColor = "transparent";
        loeschBtn.style.border = "1px solid bisque";
        loeschBtn.style.cursor = "pointer";

        loeschBtn.onclick = () => {
            appData[aktuelleListe].splice(index, 1); 
            renderAufgaben(); 
        };

        zeile.appendChild(haken);
        zeile.appendChild(textSpan);
        zeile.appendChild(loeschBtn);
        displayArea.appendChild(zeile);
    });
}

btnNeueAufgabe.addEventListener('click', () => {
    const userInput = prompt("Was soll die neue Aufgabe sein?");
    if (userInput !== null && userInput.trim() !== "") {
        appData[aktuelleListe].push({
            text: userInput,
            erledigt: false
        });
        renderAufgaben();
    }
});