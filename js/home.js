document.addEventListener("DOMContentLoaded", () => {
  const recep = JSON.parse(localStorage.getItem("recepcionista"));

  if (!recep) {
    window.location.href = "login.html";
    return;
  }

  // Título de saludo
  const titulo = document.getElementById("titulo");
  if (titulo) {
    titulo.textContent = `Hola,\n${recep.nombre}`;
  }

  // Menú inferior: aquí es CERRAR SESIÓN
  const bottomBtn = document.getElementById("bottom-main-btn");
  if (bottomBtn) {
    bottomBtn.innerHTML = `
      <span class="icon">⏻</span>
      <span class="label">Cerrar sesión</span>
    `;

    const cerrarSesion = () => {
      Swal.fire({
        title: "Cerrar sesión",
        text: "¿Seguro que quieres cerrar sesión?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, salir",
        cancelButtonText: "Cancelar"
      }).then(result => {
        if (result.isConfirmed) {
          localStorage.removeItem("recepcionista");
          Swal.fire("Sesión cerrada", "Hasta pronto.", "success").then(() => {
            window.location.href = "login.html";
          });
        }
      });
    };

    bottomBtn.addEventListener("click", cerrarSesion);
  }

  // Animación suave de entrada (por si quieres control JS extra)
  const main = document.querySelector("main.page");
  if (main) {
    main.style.opacity = "0";
    main.style.transform = "translateY(10px)";
    requestAnimationFrame(() => {
      main.style.transition = "opacity 0.35s ease-out, transform 0.35s ease-out";
      main.style.opacity = "1";
      main.style.transform = "translateY(0)";
    });
  }
});

messaging.getToken({
  vapidKey: "BCFr7D1TR67Ja2cvcZoIeX-c46t8Ichtj9nKKVmmw9rtD1lXuXKHSCReLqpb5U4u7kdleT5cZjOPLteVMueKIIY"
}).then(token => {

  const recep = JSON.parse(localStorage.getItem("recepcionista"));

  fetch(`${API_BASE_URL}/tokens/save`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      recepcionistaId: recep.id,
      token: token
    })
  });

});


messaging.onMessage(payload => {
  Swal.fire({
    icon: "info",
    title: payload.data.title,
    text: payload.data.body,
    timer: 3000
  });
});
