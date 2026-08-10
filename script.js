// ========================================
// MALLA CURRICULAR INTERACTIVA
// ========================================

// Seleccionamos todas las materias
const materias = document.querySelectorAll(".materia");

// Barra y porcentaje de progreso
const barraProgreso = document.querySelector(".barra-progreso");
const porcentaje = document.querySelector(".progreso strong");


// ========================================
// MARCAR MATERIAS
// ========================================

materias.forEach((materia) => {

    materia.addEventListener("click", () => {

        // Cambiar entre pendiente y aprobada
        materia.classList.toggle("aprobada");

        actualizarProgreso();

    });

});


// ========================================
// ACTUALIZAR PROGRESO
// ========================================

function actualizarProgreso() {

    const total = materias.length;

    const aprobadas = document.querySelectorAll(
        ".materia.aprobada"
    ).length;

    if (total === 0) {
        return;
    }

    const progreso = Math.round(
        (aprobadas / total) * 100
    );

    barraProgreso.style.width = progreso + "%";

    porcentaje.textContent = progreso + "%";
}
