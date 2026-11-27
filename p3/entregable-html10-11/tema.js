document.addEventListener("DOMContentLoaded", () => {
    const botonTema = document.getElementById("boton-tema");
    const body = document.body;
    
    const temaGuardado = localStorage.getItem("tema_usuario");
    
    if (temaGuardado) {
        body.classList.remove("modo-claro", "modo-oscuro");
        body.classList.add(temaGuardado);
    } else {
        body.classList.add("modo-claro");
    }
    
    if (botonTema) {
        botonTema.addEventListener("click", () => {
            const esModoOscuro = body.classList.contains("modo-oscuro");
            
            body.classList.remove("modo-claro", "modo-oscuro");
            const nuevoTema = esModoOscuro ? "modo-claro" : "modo-oscuro";
            body.classList.add(nuevoTema);
            
            localStorage.setItem("tema_usuario", nuevoTema);
        });
    }
});