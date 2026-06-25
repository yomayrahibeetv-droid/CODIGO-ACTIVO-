const btnAccesibilidad =
document.getElementById("btnAccesibilidad");

const panel =
document.getElementById("panelAccesibilidad");

btnAccesibilidad.onclick = () =>{

    panel.classList.toggle("active");

};

/* TEXTO */

let tamaño = 16;

function aumentarTexto(){

    tamaño += 2;

    document.body.style.fontSize =
    tamaño + "px";

}

function disminuirTexto(){

    tamaño -= 2;

    document.body.style.fontSize =
    tamaño + "px";

}

/* MODOS */

function modoOscuro(){

    document.body.classList.toggle(
    "dark-mode"
    );

}

function altoContraste(){

    document.body.classList.toggle(
    "contraste"
    );

}

/* ================= TUTORIAL ================= */

const tutorial =
document.getElementById("tutorial");

const btnTutorial =
document.getElementById("btnTutorial");

const cerrarTutorial =
document.getElementById("cerrarTutorial");

const textoTutorial =
document.getElementById("textoTutorial");

const btnSiguiente =
document.getElementById("btnSiguiente");

const mensajes = [

"Bienvenido a Código Activo. Aquí encontrarás recursos educativos modernos.",

"Puedes acceder a cursos, bibliotecas virtuales y actividades interactivas.",

"Explora todas las herramientas y disfruta la experiencia educativa."

];

let paso = 0;

btnTutorial.onclick = ()=>{

    tutorial.classList.add("active");

};

cerrarTutorial.onclick = ()=>{

    tutorial.classList.remove("active");

};

btnSiguiente.onclick = ()=>{

    paso++;

    if(paso < mensajes.length){

        textoTutorial.innerHTML =
        mensajes[paso];

    }else{

        tutorial.classList.remove("active");

        paso = 0;

        textoTutorial.innerHTML =
        mensajes[0];

    }

};