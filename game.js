const mapa = document.querySelector(".game-scene");
const mosca = document.querySelector(".fly");
const cana = document.querySelector(".rod");
const linea = document.querySelector(".fishing-line line");
const agua = document.querySelector(".ripple");
const gameCaja = document.querySelector(".game-caja");
const startBoton = document.querySelector("#start-btn");
const dialogo = document.querySelector("#dialogue");
const dialogoTexto = document.querySelector("#dialogueText");

let animando = false;
let temporizador;

startBoton.addEventListener("click", () => {
    gameCaja.classList.add("playing");
});

function typeMessage(mensaje, x, y) {
  dialogo.style.left = (x / 320 * 100) + "%";
  dialogo.style.top = (y / 180 * 100) + "%";
  dialogo.style.bottom = "auto";
  dialogo.style.transform = "translate(-50%, -110%)";
  dialogoTexto.textContent = mensaje;
  dialogo.classList.remove("hidden");
  clearTimeout(temporizador);
  temporizador = setTimeout (() => {
    dialogo.classList.add("hidden");
  }, 1000)

}

mapa.addEventListener("click", (pescar) => {
    if (animando) 
        return;

    const rect = mapa.getBoundingClientRect();
    const x = pescar.clientX - rect.left;
    const y = pescar.clientY - rect.top;
    const destino = {
        x: x * 320 / rect.width,
        y: y * 180 / rect.height
    };
    if (destino.y < 45 || destino.y > 140) {
        typeMessage("can't fish here girly!", destino.x, destino.y);
        return
    }
    if (destino.x >= 229 && destino.x <= 265 && destino.y >= 101 && destino.y <= 162) {
        typeMessage("the dock is off limits", destino.x, destino.y);
        return
    }
    animando = true;

    const flyR = mosca.getBoundingClientRect();

    const inicio = {
        x: (flyR.left + flyR.width / 2 - rect.left) * 320 / rect.width,
        y: (flyR.top + flyR.height / 2 - rect.top) * 180 / rect.height
    };

    mosca.style.opacity = "1";
    cana.style.animation = "none";
    void cana.offsetWidth;
    cana.style.animation = "rod-cast 0.4s ease-in-out";
    agua.style.opacity = "0";

    const duracion = 700;
    const altura = 38;
    const comienzo = performance.now();

    function animarFly(ahora) {
        const progreso = Math.min((ahora - comienzo) / duracion, 1);
        const flyX = inicio.x + (destino.x - inicio.x) * progreso;
        const flyY = inicio.y + (destino.y - inicio.y) * progreso - Math.sin(Math.PI * progreso) * altura;
        mosca.style.left = flyX / 320 * 100 + "%";
        mosca.style.top = flyY / 180 * 100 + "%";
        linea.setAttribute("x2", flyX);
        linea.setAttribute("y2", flyY);
        if (progreso < 1) {
            requestAnimationFrame(animarFly);
        } else {
            agua.style.left = destino.x / 320 * 100 + "%";
            agua.style.top = destino.y / 180 * 100 + "%";
            agua.style.animation = "none";
            void agua.offsetWidth;
            agua.style.animation = "water-ripple 0.8s steps(3)";
            agua.style.opacity = "1";
            animando = false;
        }
    }

    requestAnimationFrame(animarFly);
});