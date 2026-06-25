const form =
document.getElementById("formRegistro");

form.addEventListener("submit", function(e){

    e.preventDefault();

    /* PASSWORDS */

    const password =
    document.getElementById("password").value;

    const confirmar =
    document.getElementById("confirmar").value;

    /* VALIDAR */

    if(password !== confirmar){

        alert(
        "Las contraseñas no coinciden"
        );

        return;
    }

    /* ENTRAR */

    alert(
    "Registro exitoso"
    );

    /* IR A CURSOS */

    window.location.href =
    "cursos.html";

});