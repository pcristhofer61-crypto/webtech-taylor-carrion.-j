// Menú adaptable para pantallas pequeñas
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const abierto = navLinks.classList.toggle("abierto");
    menuToggle.setAttribute("aria-expanded", abierto);
    menuToggle.textContent = abierto ? "✕" : "☰";
});

// Cerrar el menú después de seleccionar una sección
document.querySelectorAll(".nav-links a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
        navLinks.classList.remove("abierto");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// Mensaje interactivo
const mensajeBtn = document.getElementById("mensajeBtn");
const mensaje = document.getElementById("mensaje");

mensajeBtn.addEventListener("click", () => {
    mensaje.textContent = "¡Excelente! JavaScript está funcionando correctamente.";
});
