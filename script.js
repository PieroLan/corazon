function crearCorazon() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerText = '❤️'; // Puedes cambiarlo por otros emojis 😍 ✨
    
    // Posición aleatoria horizontal
    heart.style.left = Math.random() * 100 + "vw";
    
    // Duración aleatoria de la caída (entre 2 y 5 segundos)
    heart.style.animationDuration = Math.random() * 3 + 2 + "s";
    
    // Tamaño aleatorio
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
    
    document.body.appendChild(heart);
    
    // Eliminar el corazón después de que termine la animación para no llenar la memoria
    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// Crear un corazón cada 300 milisegundos automáticamente
setInterval(crearCorazon, 300);

// Función para el botón (explosión de corazones extra)
function crearMuchosCorazones() {
    for(let i=0; i<30; i++) {
        setTimeout(crearCorazon, i * 50);
    }
}