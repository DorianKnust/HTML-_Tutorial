const userInput = document.getElementById('userInput'); 
const nachname = document.getElementByID('Nachname'); 

vorname.addEventListener('click', () => {
    const text1 = userInput.value;
    if(text1){
        output.innerText = 'Dein Vorname ist ' + text1; 
    } else {
        output.innerText = 'Du hat vergessen deinen Vornamen einzugeben.'
    }
    
})