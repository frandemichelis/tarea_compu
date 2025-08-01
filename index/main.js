const video = document.querySelector('.video');

video.src = "./Led Zeppelin - Going To California.mp4";

const botones = document.querySelectorAll(".btn");

const progreso = document.querySelector(".progreso");

// Agrega un oyente del evento click al boton de play
botones[0].addEventListener("click", () => {
    if(botones[0].classList.contains("play")){
        botones[0].classList.replace("play","pause");
        video.play();
        setInterval(reproducir, 100); 
    }
    else{
        botones[0].classList.replace("pause","play");
        video.pause();
    }
})

let contenedorProgreso = document.querySelector (".contenedor-progreso");

botones[1].addEventListener("click", () =>{
    video.requestFullscreen();
})

function reproducir(){
    let porcentaje = video.currentTime * 100/video.duration;
    progreso.style.width = porcentaje+"%";
}

function iraTiempo(evento){
    let progreso = document.querySelector (".progreso");
    let ratonX = evento.offsetX;
    progreso.style.width = `${ratonX}px`;
    video.currentTime = ratonX*video.duration/534;
}

function volumen(evento){
    const vol = document.querySelector (".volumen");
    let ratonX = evento.offsetX;
    vol.style.width = `${ratonX}px`;
    video.volume = ratonX*1
}
