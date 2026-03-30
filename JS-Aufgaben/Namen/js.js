function nameSetzen() {
    let vorname = document.getElementById('userInputVor');
    let nachname = document.getElementById('userInputNach');
    let willkommenText = document.getElementById('willkommenText');

    if(vorname.value !== '' && nachname.value !== ''){
        let text = 'Willkommen ' + vorname.value + ' ' + nachname.value; 
        willkommenText.innerHTML = text; 
    } else {
        'Vor oder Nachnname nicht gesetzt';
    }
    
}
