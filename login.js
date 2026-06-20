import { auth } from "./firebase.js";

import {
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

const loginBtn = document.getElementById("loginBtn");
const mensaje = document.getElementById("mensaje");

const provider = new GoogleAuthProvider();

function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = `mensaje ${tipo}`;
}

loginBtn.addEventListener("click", async () => {
  try {
    mostrarMensaje("Abriendo inicio de sesión con Google...", "info");

    loginBtn.disabled = true;
    loginBtn.textContent = "Ingresando...";

    await signInWithPopup(auth, provider);

    mostrarMensaje("Ingreso correcto. Redirigiendo...", "exito");

    setTimeout(() => {
      window.location.href = "formulario.html";
    }, 1000);

  } catch (error) {
    loginBtn.disabled = false;
    loginBtn.textContent = "Ingresar con Google";
    mostrarMensaje("No se pudo iniciar sesión.", "error");
  }
});

onAuthStateChanged(auth, (user) => {
  if (user) {
    window.location.href = "formulario.html";
  }
});