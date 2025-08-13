let intervalo;
let tiempoRestante;
let tiempoOriginal;
let pausado = false;
let sonidoActivado = true;

function iniciarContador() {
    if (pausado && tiempoRestante !== undefined) {
        // Reanudar desde pausa
        pausado = false;
        document.querySelector('.btn-primary').textContent = '▶ Iniciar';
        document.querySelector('.timer-display').classList.remove('paused');
        empezarIntervalo();
        return;
    }
    
    clearInterval(intervalo);
    const minutos = parseInt(document.getElementById("tiempo").value, 10);
    const mensaje = document.getElementById("textoTarea").value || "Tiempo de trabajo";
    
    document.getElementById("mensaje").textContent = mensaje;
    document.getElementById("mensajeCompleto").textContent = mensaje;
    
    tiempoRestante = minutos * 60; // en segundos
    tiempoOriginal = tiempoRestante;
    pausado = false;
    
    // Actualizar inmediatamente la visualización
    actualizarDisplay();
    empezarIntervalo();
}

function empezarIntervalo() {
    intervalo = setInterval(() => {
        if (tiempoRestante <= 0) {
            // Detener el contador cuando llega a 0
            clearInterval(intervalo);
            document.getElementById("contador").classList.add('expired');
            document.getElementById("contadorCompleto").classList.add('expired');
            document.getElementById("mensaje").textContent = "¡Tiempo terminado!";
            document.getElementById("mensajeCompleto").textContent = "¡Tiempo terminado!";
            
            // Reproducir sonido de alerta (opcional)
            if (sonidoActivado) {
                reproducirSonidoAlerta();
            }
            return;
        }
        
        tiempoRestante--;
        actualizarDisplay();
    }, 1000);
}

function actualizarDisplay() {
    const minutosRestantes = Math.floor(Math.abs(tiempoRestante) / 60);
    const segundosRestantes = Math.abs(tiempoRestante) % 60;
    
    const signo = tiempoRestante < 0 ? "-" : "";
    const tiempoFormateado = `${signo}${String(minutosRestantes).padStart(2, "0")}:${String(segundosRestantes).padStart(2, "0")}`;
    
    document.getElementById("contador").textContent = tiempoFormateado;
    document.getElementById("contadorCompleto").textContent = tiempoFormateado;
    
    // Cambiar color cuando el tiempo se agota
    if (tiempoRestante < 0) {
        document.getElementById("contador").style.color = "#dc3545";
        document.getElementById("contadorCompleto").style.color = "#dc3545";
    } else if (tiempoRestante < 60) {
        document.getElementById("contador").style.color = "#fd7e14";
        document.getElementById("contadorCompleto").style.color = "#fd7e14";
    } else {
        document.getElementById("contador").style.color = "#333";
        document.getElementById("contadorCompleto").style.color = "#333";
    }
}

function pausarContador() {
    if (intervalo) {
        if (pausado) {
            // Reanudar
            pausado = false;
            document.querySelector('.btn-secondary').textContent = '⏸ Pausar';
            document.querySelector('.timer-display').classList.remove('paused');
            empezarIntervalo();
        } else {
            // Pausar
            pausado = true;
            clearInterval(intervalo);
            document.querySelector('.btn-secondary').textContent = '▶ Reanudar';
            document.querySelector('.timer-display').classList.add('paused');
        }
    }
}

function reiniciarContador() {
    clearInterval(intervalo);
    pausado = false;
    document.querySelector('.btn-secondary').textContent = '⏸ Pausar';
    document.querySelector('.timer-display').classList.remove('paused');
    
    const minutos = parseInt(document.getElementById("tiempo").value, 10);
    tiempoRestante = minutos * 60;
    tiempoOriginal = tiempoRestante;
    
    document.getElementById("contador").classList.remove('expired');
    document.getElementById("contadorCompleto").classList.remove('expired');
    
    actualizarDisplay();
    
    document.getElementById("mensaje").textContent = document.getElementById("textoTarea").value || "Configura el tiempo y presiona iniciar";
    document.getElementById("mensajeCompleto").textContent = document.getElementById("textoTarea").value || "Configura el tiempo y presiona iniciar";
}

function ajustarTiempo(segundos) {
    if (tiempoRestante !== undefined) {
        tiempoRestante += segundos;
        if (tiempoRestante < 0) tiempoRestante = 0;
        actualizarDisplay();
    }
}

function reproducirSonidoAlerta() {
    // Crear un beep usando Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 1);
    } catch (e) {
        console.log('No se puede reproducir sonido de alerta');
    }
}

function activarPantallaCompleta() {
    const pantallaCompleta = document.getElementById("pantallaCompleta");
    const container = document.querySelector(".container");
    
    if (pantallaCompleta.style.display === "none" || pantallaCompleta.style.display === "") {
        // Mostrar pantalla completa
        pantallaCompleta.style.display = "flex";
        container.style.display = "none";
        document.body.style.overflow = "hidden";
        
        // Actualizar el contenido de pantalla completa
        document.getElementById("contadorCompleto").textContent = document.getElementById("contador").textContent;
        document.getElementById("mensajeCompleto").textContent = document.getElementById("mensaje").textContent;
        
        // Copiar clases de estado
        if (document.getElementById("contador").classList.contains('expired')) {
            document.getElementById("contadorCompleto").classList.add('expired');
        }
        
        const elem = document.documentElement;
        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        } else if (elem.mozRequestFullScreen) {
            elem.mozRequestFullScreen();
        } else if (elem.webkitRequestFullscreen) {
            elem.webkitRequestFullscreen();
        } else if (elem.msRequestFullscreen) {
            elem.msRequestFullscreen();
        }
    } else {
        // Salir de pantalla completa
        salirPantallaCompleta();
    }
}

function salirPantallaCompleta() {
    const pantallaCompleta = document.getElementById("pantallaCompleta");
    const container = document.querySelector(".container");
    
    pantallaCompleta.style.display = "none";
    container.style.display = "block";
    document.body.style.overflow = "auto";
    
    if (document.exitFullscreen) {
        document.exitFullscreen();
    } else if (document.mozCancelFullScreen) {
        document.mozCancelFullScreen();
    } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
    }
}

// Escuchar cuando se sale de pantalla completa con ESC
document.addEventListener('fullscreenchange', function() {
    if (!document.fullscreenElement) {
        salirPantallaCompleta();
    }
});

document.addEventListener('webkitfullscreenchange', function() {
    if (!document.webkitFullscreenElement) {
        salirPantallaCompleta();
    }
});

document.addEventListener('mozfullscreenchange', function() {
    if (!document.mozFullScreenElement) {
        salirPantallaCompleta();
    }
});

document.addEventListener('msfullscreenchange', function() {
    if (!document.msFullscreenElement) {
        salirPantallaCompleta();
    }
});

// Actualizar el display inicial
document.addEventListener('DOMContentLoaded', function() {
    const minutos = parseInt(document.getElementById("tiempo").value, 10);
    tiempoRestante = minutos * 60;
    actualizarDisplay();
});

// Escuchar cambios en el input de tiempo
document.getElementById("tiempo").addEventListener('input', function() {
    if (!intervalo) {
        const minutos = parseInt(this.value, 10);
        tiempoRestante = minutos * 60;
        actualizarDisplay();
    }
});
