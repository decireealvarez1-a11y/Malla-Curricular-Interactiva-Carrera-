// ========================================
// MALLA CURRICULAR INTERACTIVA
// ========================================

// Todas las materias
const materias = document.querySelectorAll(".materia");

// Todos los periodos
const semestres = document.querySelectorAll(".semestre");

// Barra de progreso
const barraProgreso = document.querySelector(".barra-progreso");

// Porcentaje
const porcentaje = document.querySelector(".progreso strong");


// ========================================
// CARGAR AVANCE GUARDADO
// ========================================

const materiasAprobadas =
    JSON.parse(localStorage.getItem("materiasAprobadas")) || [];


// ========================================
// RESTAURAR MATERIAS APROBADAS
// ========================================

materias.forEach((materia, indice) => {

    if (materiasAprobadas.includes(indice)) {
        materia.classList.add("aprobada");
    }

});


// ========================================
// CONFIGURAR PERIODOS
// ========================================

function actualizarBloqueos() {

    semestres.forEach((semestre, indice) => {

        const numeroSemestre = indice + 1;

        // El primer periodo siempre está disponible
        if (numeroSemestre === 1) {

            semestre.classList.remove("bloqueado");

            activarMaterias(semestre);

            return;
        }


        // Buscar el periodo anterior
        const semestreAnterior =
            semestres[indice - 1];

        const materiasAnteriores =
            semestreAnterior.querySelectorAll(".materia");


        // Comprobar si todas están aprobadas
        const todasAprobadas =
            Array.from(materiasAnteriores)
                .every(materia =>
                    materia.classList.contains("aprobada")
                );


        if (todasAprobadas) {

            // DESBLOQUEAR
            semestre.classList.remove("bloqueado");

            activarMaterias(semestre);

        } else {

            // BLOQUEAR
            semestre.classList.add("bloqueado");

            bloquearMaterias(semestre);

        }

    });

}


// ========================================
// ACTIVAR MATERIAS
// ========================================

function activarMaterias(semestre) {

    const materias =
        semestre.querySelectorAll(".materia");

    materias.forEach(materia => {

        materia.disabled = false;

        // Evitar duplicar eventos
        if (materia.dataset.evento === "activo") {
            return;
        }

        materia.dataset.evento = "activo";

        materia.addEventListener("click", () => {

            // Marcar / desmarcar
            materia.classList.toggle("aprobada");

            guardarAvance();

            actualizarProgreso();

            actualizarBloqueos();

        });

    });

}


// ========================================
// BLOQUEAR MATERIAS
// ========================================

function bloquearMaterias(semestre) {

    const materias =
        semestre.querySelectorAll(".materia");

    materias.forEach(materia => {

        materia.disabled = true;

    });

}


// ========================================
// GUARDAR AVANCE
// ========================================

function guardarAvance() {

    const aprobadas = [];

    materias.forEach((materia, indice) => {

        if (materia.classList.contains("aprobada")) {

            aprobadas.push(indice);

        }

    });

    localStorage.setItem(
        "materiasAprobadas",
        JSON.stringify(aprobadas)
    );

}


// ========================================
// ACTUALIZAR PROGRESO
// ========================================

function actualizarProgreso() {

    const total = materias.length;

    const aprobadas =
        document.querySelectorAll(
            ".materia.aprobada"
        ).length;


    if (total === 0) {
        return;
    }


    const progreso =
        Math.round((aprobadas / total) * 100);


    barraProgreso.style.width =
        progreso + "%";


    porcentaje.textContent =
        progreso + "%";

}


// ========================================
// INICIAR MALLA
// ========================================

actualizarProgreso();

actualizarBloqueos();
