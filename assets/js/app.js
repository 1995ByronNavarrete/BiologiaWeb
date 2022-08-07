import acceso from './modulos/acceso.js';

document.addEventListener("DOMContentLoaded", () => {
    acceso.verificarExiteSesion();
    acceso.cerrarSesion();
});
