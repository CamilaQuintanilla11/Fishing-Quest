const mapa = document.querySelector(".game-scene");
const mosca = document.querySelector(".fly");
const cana = document.querySelector(".rod");
const linea = document.querySelector(".fishing-line line");
const agua = document.querySelector(".ripple");
const gameCaja = document.querySelector(".game-caja");
const startBoton = document.querySelector("#start-btn");
const dialogo = document.querySelector("#dialogue");
const dialogoTexto = document.querySelector("#dialogueText");
const pescadoBtn = document.querySelector("#pescar-btn");
const pescadoCard = document.querySelector("#pescado-card");
const pescadoImg = document.querySelector("#pescado-atrapado");
const pescadoNombre = document.querySelector("#pescado-nombre");
const pescadoFact = document.querySelector("#pescado-fact");
const continuarBtn = document.querySelector("#continue-btn");
const pescadoCounter = document.querySelector("#pescado-number");
const musicaFondo = document.querySelector("#backgroundMusic");

musicaFondo.volume = 0.2;

let estado = "ready";
let temporizador;
let temporizadorMordida;
let temporizadorEscape;
const pecesDescubiertos = new Set() ;
let ultimoDestino = { x: 160, y: 90 };
const ultimoMensaje = {};


const peces = [
    {
        nombre: "Coho Salmon",
        imagen: "assets/peces/coho-salmon.png",
        dato: "They undergo a ridiculous makeover. Coho salmon are generally silver in the ocean, but turn deep red when they return to freshwater to spawn."
    },
    {
        nombre: "Rainbow Trout",
        imagen: "assets/peces/rainbow-trout.png",
        dato: "They literally have built-in rainbows! Their pinkish lateral stripe and shimmering scales can reflect all sorts of colors depending on the light."
    },
    {
        nombre: "Cutthroat Trout",
        imagen: "assets/peces/cutthroat-trout.png",
        dato: "They're native to western North America. Different subspecies live in different watersheds, from coastal rivers to mountain lakes."
    },
    {
        nombre: "Steelhead",
        imagen: "assets/peces/steelhead.png",
        dato: "A steelhead is the ocean-going form of a rainbow trout! In the ocean, they're typically silvery. When they return to freshwater, their coloration changes and becomes more like a trout."
    },
    {
        nombre: "Blue Gill",
        imagen: "assets/peces/bluegill.png",
        dato: "They have a very dramatic dating life. Males sometimes use different reproductive strategies: some defend nests, while smaller males can sneak into nests to fertilize eggs."
    },
    {
        nombre: "Cat fish",
        imagen: "assets/peces/catfish.png",
        dato: "THEY CAN TASTE WITH THEIR WHOLE BODY. Catfish have taste buds distributed across their skin, especially concentrated around their barbels...lol"
    },
    {
        nombre: "Golden trout",
        imagen: "assets/peces/golden-trout.png",
        dato: "They're mountain specialists. California golden trout are native to high-elevation streams and lakes in the southern Sierra Nevada."
    },
    {
        nombre: "Largemouth bass",
        imagen: "assets/peces/largemouth-bass.png",
        dato: "Their mouths are HUGE (duh, the name). Their upper jaw extends beyond the back edge of their eye, which is actually one way to distinguish them from smallmouth bass."
    },
    {
        nombre: "Northern Pike",
        imagen: "assets/peces/northern-pike.png",
        dato: "They sometimes eat other pike and they're basically underwater crocodiles. Their elongated bodies, camouflage patterns, and hunting style make them formidable predators.."
    }
];

const mensajes = {
    fueraRio: [
        "can't fish here girly!",
        "girl does this look like water to you?",
        "let's try a different spot.",
        "okay weird spot.",
        "are fish hidding in the grass?"
    ],
    muelle: [
        "the dock isn't a fishing spot!",
        "eric! you're on the dock.",
        "try casting like not here?",
        "the fish are in the water, remember?"
    ],
    buenLance: [
        "nice cast!",
        "looking good, girly!",
        "that was a good one!",
        "let's see what lives down there...",
        "se ve bien!",
        "now we wait..."
    ],

    mordida: [
        "HAY ALGO AHÍ!",
        "OH! YOU'VE GOT A BITE!",
        "ERIC! APÚRATE",
        "HAY ALGO EN LA CAÑA",
        "QUE NO SE TE ESCAPE"
    ],

    escape: [
        "oh no! It got away!",
        "too slow Eric!",
        "the fish won this round.",
        "almost had it!",
        "try to be faster? i mean..."
    ],
    reelando: [
        "COME OOOON",
        "100% 100%",
        "AGÁRRATE",
        "I THINK YOU'VE GOT ONE!",
        "(camila is the best?)"
    ]
};

startBoton.addEventListener("click", () => {
    gameCaja.classList.add("playing");
    musicaFondo.play();
});


function elegirMensaje(tipo) {
    const opciones = mensajes[tipo];

    const disponibles = opciones.filter(
        mensaje => mensaje !== ultimoMensaje[tipo]
    )

    const elegido = disponibles[Math.floor(Math.random() * disponibles.length)];

    ultimoMensaje[tipo] = elegido

    return elegido;
}

function typeMessage(mensaje, x, y, duracion=1800) {
  dialogo.style.left = (x / 320 * 100) + "%";
  dialogo.style.top = (y / 180 * 100) + "%";
  dialogo.style.bottom = "auto";
  dialogo.style.transform = "translate(-50%, -110%)";
  dialogoTexto.textContent = mensaje;
  dialogo.classList.remove("celebration");
  dialogo.classList.remove("hidden");
  clearTimeout(temporizador);
  temporizador = setTimeout (() => {
    dialogo.classList.add("hidden");
  }, duracion)

}

mapa.addEventListener("click", (pescar) => {
    if (estado !== "ready"){
        return;
    }

    const rect = mapa.getBoundingClientRect();
    const x = pescar.clientX - rect.left;
    const y = pescar.clientY - rect.top;
    const destino = {
        x: x * 320 / rect.width,
        y: y * 180 / rect.height
    };
    if (destino.y < 45 || destino.y > 140) {
        typeMessage(elegirMensaje("fueraRio"), destino.x, destino.y, 2000);
        return
    }
    if (destino.x >= 229 && destino.x <= 265 && destino.y >= 101 && destino.y <= 162) {
        typeMessage(elegirMensaje("muelle"), destino.x, destino.y, 2000);
        return
    }

    estado = "casting";
    ultimoDestino = destino;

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
            estado = "waiting";
            typeMessage(elegirMensaje("buenLance"), destino.x, destino.y);
            const espera = 1000 + Math.random() * 4000;
            temporizadorMordida = setTimeout(() => {
                if (estado !== "waiting"){
                    return;
                }
                estado = "bite";
                typeMessage(elegirMensaje("mordida"), destino.x, destino.y, 2500);
                pescadoBtn.classList.remove("hidden");
                temporizadorEscape = setTimeout(() => {
                    if (estado !== "bite"){
                        return;
                    }
                    estado = "ready";
                    pescadoBtn.classList.add("hidden")
                    mosca.style.opacity = "0";
                    agua.style.opacity = "0";

                    linea.setAttribute("x2", 231);
                    linea.setAttribute("y2", 91.5);
                    typeMessage(elegirMensaje("escape"), destino.x, destino.y, 2500);
                }, 5000);
            }, espera);
        }
    }
    requestAnimationFrame(animarFly);
});

pescadoBtn.addEventListener("click", (evento) => {
    evento.stopPropagation();
    if (estado !== "bite") {
        return;
    }
    clearTimeout(temporizadorEscape);
    estado = "reeling";
    pescadoBtn.classList.add("hidden");
    typeMessage(elegirMensaje("reelando"), ultimoDestino.x, ultimoDestino.y, 2000);

    setTimeout(() => {
        const pez = peces[Math.floor(Math.random() * peces.length)];
        estado = "caught";
        pescadoImg.src = pez.imagen;
        pescadoImg.alt = pez.nombre; 

        pescadoNombre.textContent = pez.nombre;
        pescadoFact.textContent = pez.dato;
        pecesDescubiertos.add(pez.nombre);

        pescadoCounter.textContent = pecesDescubiertos.size;
        pescadoCard.classList.remove("hidden");
    }, 1500);
})
let coolCounter = 0;
continuarBtn.addEventListener("click", (evento) => {
    evento.stopPropagation();

    pescadoCard.classList.add("hidden");
    mosca.style.opacity = "0";
    agua.style.opacity = "0";
    linea.setAttribute("x2", 231);
    linea.setAttribute("y2", 91.5);

    estado = "ready";

    if (pecesDescubiertos.size === peces.length && coolCounter === 0) {
        typeMessage("descubriste los 9 peces, wooo!", 160, 90, 4000);
        dialogo.classList.add("celebration");
        coolCounter += 1;
    } 
    else {
        typeMessage("ready for another cast!",160, 35, 1500);
    }
});