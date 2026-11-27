/* 1. Referencias del DOM */
const elementoRaiz = document.documentElement;
const switchTema = document.getElementById("switch-tema");
const formularioContacto = document.querySelector(".formulario-contacto");

/* 2. Funciones auxiliares */
function aplicarTema(tema) {
  const temaValido = tema === "oscuro" ? "oscuro" : "claro";
  elementoRaiz.setAttribute("data-tema", temaValido);

  if (switchTema) {
    switchTema.checked = temaValido === "oscuro";
  }

  try {
    localStorage.setItem("temaPortafolio", temaValido);
  } catch (error) {
    // Si localStorage está bloqueado en el navegador, el cambio visual igual funciona
  }
}

function cargarTemaInicial() {
  let temaGuardado = null;

  try {
    temaGuardado = localStorage.getItem("temaPortafolio");
  } catch (error) {
    temaGuardado = null;
  }

  if (temaGuardado === "oscuro" || temaGuardado === "claro") {
    aplicarTema(temaGuardado);
  } else {
    const temaActualHtml = elementoRaiz.getAttribute("data-tema") || "claro";
    aplicarTema(temaActualHtml);
  }
}

/* 3. Inicialización y eventos */
cargarTemaInicial();

if (switchTema) {
  switchTema.addEventListener("change", () => {
    const nuevoTema = switchTema.checked ? "oscuro" : "claro";
    aplicarTema(nuevoTema);
  });
}

if (formularioContacto) {
  formularioContacto.addEventListener("submit", (evento) => {
    evento.preventDefault();
    formularioContacto.reset();
  });
}