/* ========================= */
/*         curso.js          */
/* ========================= */

function enviarMensaje(){

    let mensaje = document.getElementById("mensaje").value;

    if(mensaje.trim() === ""){
        return;
    }

    let chatBox = document.getElementById("chatBox");

    let nuevo = document.createElement("div");

    nuevo.classList.add("mensaje");
    nuevo.classList.add("usuario-msg");

    nuevo.innerHTML = "👤 " + mensaje;

    chatBox.appendChild(nuevo);

    document.getElementById("mensaje").value = "";

    chatBox.scrollTop = chatBox.scrollHeight;
}