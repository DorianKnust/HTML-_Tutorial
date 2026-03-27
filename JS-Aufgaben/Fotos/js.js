const button = document.getElementById('skipButton');
const alleBilder = document.querySelectorAll('.Bild');

button.addEventListener('click', function() {
    
    alleBilder.forEach(function(bild) {
        bild.style.display = 'none'; 
    });

    const neuesBild = document.getElementById('Bild3');
    neuesBild.style.display = 'block'; 
    
    button.textContent = "Bild wurde gewechselt!";

});