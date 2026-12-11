/**
 * Muestra mensajes de confirmación global respetando la paleta semántica (10%)
 */
function mostrarAlerta(mensaje, tipo) {
  const banner = document.getElementById("global-feedback");
  if (!banner) return;

  banner.textContent = mensaje;
  banner.className = "feedback-banner show " + tipo;
}

document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. INTERACCIÓN SIMULACIÓN DE IA (Aceptar / Editar / Rechazar)
     ========================================================= */
  const aiButtons = document.querySelectorAll("[data-ai-action]");

  aiButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.getAttribute("data-ai-action");
      const target = btn.getAttribute("data-target");

      const textEl = document.getElementById(`ia-texto-${target}`);
      const editorEl = document.getElementById(`ia-editor-${target}`);
      const statusEl = document.getElementById(`ia-status-${target}`);

      if (!textEl || !editorEl || !statusEl) return;

      if (action === "accept") {
        // Si estaba editando, guarda el nuevo texto antes de aceptar
        if (!editorEl.classList.contains("hidden") && editorEl.value.trim() !== "") {
          textEl.textContent = editorEl.value.trim();
          editorEl.classList.add("hidden");
          textEl.classList.remove("hidden");
        }
        statusEl.textContent = "Sugerencia de IA aceptada y aplicada.";
        statusEl.style.color = "#157347";
        mostrarAlerta("Confirmación: La recomendación de IA ha sido aceptada.", "success");
      }

      if (action === "edit") {
        if (editorEl.classList.contains("hidden")) {
          editorEl.value = textEl.textContent.trim();
          textEl.classList.add("hidden");
          editorEl.classList.remove("hidden");
          editorEl.focus();
          statusEl.textContent = "Modo edición activo: modifica el texto y presiona Aceptar.";
          statusEl.style.color = "#927008";
          mostrarAlerta("Precaución: Estás editando manualmente la salida de IA.", "warning");
        } else {
          textEl.textContent = editorEl.value.trim() || textEl.textContent;
          editorEl.classList.add("hidden");
          textEl.classList.remove("hidden");
          statusEl.textContent = "Cambios guardados en la simulación.";
          statusEl.style.color = "#157347";
        }
      }

      if (action === "reject") {
        editorEl.classList.add("hidden");
        textEl.classList.remove("hidden");
        statusEl.textContent = "Sugerencia de IA rechazada por el usuario.";
        statusEl.style.color = "#bb2d3b";
        mostrarAlerta("Sugerencia de IA descartada.", "error");
      }
    });
  });

  /* =========================================================
     2. PANTALLA 1: GUARDAR COTIZACIÓN CON CONFIRMACIÓN "¿SEGURO?"
     ========================================================= */
  const btnGuardarCot = document.getElementById("btn-guardar-cot");
  const confirmBox = document.getElementById("confirm-guardar");
  const btnConfirmSi = document.getElementById("btn-confirm-si");
  const btnConfirmNo = document.getElementById("btn-confirm-no");

  if (btnGuardarCot && confirmBox) {
    btnGuardarCot.addEventListener("click", () => {
      confirmBox.classList.remove("hidden");
      mostrarAlerta("Precaución: Confirma si deseas guardar la cotización.", "warning");
    });

    btnConfirmSi.addEventListener("click", () => {
      confirmBox.classList.add("hidden");
      mostrarAlerta("Cotización guardada correctamente en el historial comercial.", "success");
    });

    btnConfirmNo.addEventListener("click", () => {
      confirmBox.classList.add("hidden");
      mostrarAlerta("Guardado cancelado.", "error");
    });
  }

  // Buscador en vivo Pantalla 1 (Historial)
  const searchHistorial = document.getElementById("search-historial");
  if (searchHistorial) {
    searchHistorial.addEventListener("input", (e) => {
      const term = e.target.value.toLowerCase();
      document.querySelectorAll("#historial-list li").forEach((item) => {
        item.style.display = item.textContent.toLowerCase().includes(term) ? "" : "none";
      });
    });
  }

  /* =========================================================
     3. PANTALLA 2: BOTÓN "RESUMIR TODO" Y BUSCADOR PENDIENTES
     ========================================================= */
  const btnResumirTodo = document.getElementById("btn-resumir-todo");
  if (btnResumirTodo) {
    btnResumirTodo.addEventListener("click", () => {
      const textoP2 = document.getElementById("ia-texto-p2");
      if (textoP2) {
        textoP2.textContent =
          "Resumen actualizado (IA): 3 tareas pendientes priorizadas — 1) Catálogo Retail hoy, 2) Tarifa Logística, 3) Orden Construcción. Empresa 1 y Empresa 2 sin bloqueos.";
      }
      mostrarAlerta("Resumen general generado por la simulación de IA.", "success");
    });
  }

  const searchPendientes = document.getElementById("search-pendientes");
  if (searchPendientes) {
    searchPendientes.addEventListener("input", (e) => {
      const term = e.target.value.toLowerCase();
      document.querySelectorAll("#pendientes-list li").forEach((item) => {
        item.style.display = item.textContent.toLowerCase().includes(term) ? "" : "none";
      });
    });
  }

  /* =========================================================
     4. PANTALLA 3: FILTRAR CLIENTES, BOTÓN IA Y RESPALDO NUBE
     ========================================================= */
  const btnIaFiltrar = document.getElementById("btn-ia-filtrar");
  if (btnIaFiltrar) {
    btnIaFiltrar.addEventListener("click", () => {
      const textoP3 = document.getElementById("ia-texto-p3");
      if (textoP3) {
        textoP3.textContent =
          "Filtro IA aplicado: Mostrando empresas verificadas con alta prioridad de atención y notificaciones listas.";
      }
      mostrarAlerta("Filtro inteligente de clientes ejecutado.", "success");
    });
  }

  const btnNube = document.getElementById("btn-nube");
  if (btnNube) {
    btnNube.addEventListener("click", () => {
      mostrarAlerta("Respaldo en la Nube completado con éxito por seguridad.", "success");
    });
  }

  const searchClientes = document.getElementById("search-clientes");
  if (searchClientes) {
    searchClientes.addEventListener("input", (e) => {
      const term = e.target.value.toLowerCase();
      document.querySelectorAll("#clientes-lista-p3 li").forEach((item) => {
        item.style.display = item.textContent.toLowerCase().includes(term) ? "" : "none";
      });
    });
  }
});