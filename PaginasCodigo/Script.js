// Funciones para abrir y cerrar las ventanas Modales de Objetivo y Manifiesto

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// Cerrar el modal si el usuario hace clic fuera de la caja blanca
window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
};

/* ==========================================================================
FUNCIÓN PARA ABRIR Y CERRAR LAS SEMANAS (TOGGLE)
   ========================================================================== */
function toggleWeek(elementoTitulo) {
    // Busca la etiqueta principal (.week-card) de la semana a la que le dimos clic
    const tarjeta = elementoTitulo.closest('.week-card');
    
    // Alterna la clase 'activa'. Si la tiene, se la quita (cierra). Si no la tiene, se la pone (abre).
    tarjeta.classList.toggle('activa');
}