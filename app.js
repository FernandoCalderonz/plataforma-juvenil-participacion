const btmMensajes = document.getElementById('btmMensajes');
const mensajesClase = document.getElementById('MensajesClase');
let contadorDeClics = 0;

btmMensajes.addEventListener('click', () => {
    
    mensajesClase.textContent = 'Hola, este es un mensaje de alerta!';
    mensajesClase.textContent = 'el texto que quisimos mostrar en el parrafo' + contadorDeClics;
    contadorDeClics ++;
});

