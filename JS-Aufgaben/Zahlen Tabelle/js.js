let zahlen = document.getElementById('tabelle'); 

for(let i = 1; i <= 5; i++){
    let zeile = document.createElement('tr');
    for(let b = 1; b <=5; b++){
        let zelle = document.createElement('td');
        zelle.textContent = i * b;
        zeile.appendChild(zelle);
    }
    zahlen.appendChild(zeile);
}
