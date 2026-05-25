function messageBienvenue() {
    alert("Bienvenue dans le monde de Ademo et N.O.S.");
    
    const titre = document.querySelector('h1');
    if (titre) {
        titre.style.color = '#343975';
    }
}


function mettreEnValeurImage() {
    const image = document.querySelector('.image-image');
    
    if (image) {
        image.classList.toggle('retrecie');
    }
}


function gererFormulaire(event) {
    event.preventDefault(); 
    
     alert(`Cette page contact est factice.`);
    
    document.getElementById('monFormulaire').reset();
}