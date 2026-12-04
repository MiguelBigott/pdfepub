"use strict";
// Modo claro u oscuro antes de pintar nada, para que la ventana no parpadee. Oscuro por defecto.
(() => {
  let tema = "oscuro";
  try { tema = localStorage.getItem("pe.tema") || "oscuro"; } catch { /* sin almacenamiento */ }
  document.documentElement.dataset.tema = tema === "claro" ? "claro" : "oscuro";
})();
