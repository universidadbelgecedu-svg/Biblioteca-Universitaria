import { auth, db } from "./firebase.js";

import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

import {
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const correoUsuario = document.getElementById("correoUsuario");
const logoutBtn = document.getElementById("logoutBtn");
const registroForm = document.getElementById("registroForm");
const mensaje = document.getElementById("mensaje");
const btnEnviar = document.getElementById("btnEnviar");

let usuarioActual = null;

function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = `mensaje ${tipo}`;
}

onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "login.html";
  } else {
    usuarioActual = user;
    correoUsuario.textContent = user.email;
    mostrarMensaje("Bienvenid@. Completa tu registro.", "info");
  }
});

logoutBtn.addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "login.html";
});

registroForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!usuarioActual) {
    mostrarMensaje("Primero debes iniciar sesión.", "error");
    return;
  }

  btnEnviar.disabled = true;
  btnEnviar.textContent = "Guardando...";

  const datos = {
    uid: usuarioActual.uid,
    correo: usuarioActual.email,
    nombre: document.getElementById("nombre").value,
    carnet: document.getElementById("carnet").value,
    tipoUsuario: document.getElementById("tipoUsuario").value,
    carrera: document.getElementById("carrera").value,
    servicio: document.getElementById("servicio").value,
    fecha: serverTimestamp()
  };

  try {
    await addDoc(collection(db, "registros_biblioteca"), datos);

    mostrarMensaje("Registro guardado correctamente.", "exito");
    registroForm.reset();

  } catch (error) {
    console.error(error);
    mostrarMensaje("Error al guardar en Firebase.", "error");
  }

  btnEnviar.disabled = false;
  btnEnviar.textContent = "Enviar registro";
});