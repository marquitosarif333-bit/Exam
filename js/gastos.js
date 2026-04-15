document.addEventListener("DOMContentLoaded", function() {

    const gastos = document.getElementById("gastos");
    const input = document.getElementById("inputAcumulado");
    const boton = document.getElementById("btnGuardar");

    const formularioGuardado = localStorage.getItem("nombre");

    if (formularioGuardado) {
        gastos.innerText = "Hola, " + formularioGuardado + " 👋";
    }

    boton.addEventListener("click", function() {
        const nombre = input.value.trim();

        if (nombre !== "") {
            localStorage.setItem("nombre", nombre);
            gastos.innerText = "Hola, " + nombre + " 👋";
        } else {
            alert("Total acumulados de gastos");
        }
    });

});