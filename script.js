// ==========================================
// MALLA CURRICULAR INTERACTIVA
// DESBLOQUEO POR PRERREQUISITOS
// ==========================================

const materias = document.querySelectorAll(".materia");
const barraProgreso = document.querySelector(".barra-progreso");
const porcentaje = document.querySelector(".progreso strong");

// ==========================================
// PRERREQUISITOS
// ==========================================

const prerrequisitos = {

    "English I": "Elementary English",
    "English II": "English I",
    "English III": "English II",
    "English IV": "English III",
    "English V": "English IV",
    "English VI": "English V",
    "English VII": "English VI",
    "English VIII": "English VII"

};


// ==========================================
// AVANCE GUARDADO
// ==========================================

let materiasAprobadas =
    JSON.parse(localStorage.getItem("materiasAprobadas")) || [];


// ==========================================
// OBTENER NOMBRE DE LA MATERIA
// ==========================================

function nombreMateria(materia) {

    return materia.textContent
        .replace("✓ Aprobada", "")
        .replace("🔒", "")
        .trim();

}


// ==========================================
// COMPROBAR SI UNA MATERIA ESTÁ APROBADA
// ==========================================

function estaAprobada(nombre) {

    return materiasAprobadas.includes(nombre);

}


// ==========================================
// COMPROBAR SI UNA MATERIA ESTÁ DESBLOQUEADA
// ==========================================

function estaDesbloqueada(nombre) {

    // Si no tiene prerrequisito,
    // queda disponible inicialmente.
    if (!prerrequisitos[nombre]) {
        return true;
    }

    const requisito = prerrequisitos[nombre];

    return estaAprobada(requisito);
}


// ==========================================
// ACTUALIZAR ESTADO DE LAS MATERIAS
// ==========================================

function actualizarMaterias() {

    materias.forEach(materia => {

        const nombre = nombreMateria(materia);

        // ------------------------------
        // MATERIA APROBADA
        // ------------------------------

        if (estaAprobada(nombre)) {

            materia.classList.add("aprobada");
            materia.disabled = false;

            return;
        }


        // ------------------------------
        // MATERIA DESBLOQUEADA
        // ------------------------------

        if (estaDesbloqueada(nombre)) {

            materia.disabled = false;
            materia.classList.remove("bloqueada");

        }


        // ------------------------------
        // MATERIA BLOQUEADA
        // ------------------------------

        else {

            materia.disabled = true;
            materia.classList.add("bloqueada");

        }

    });

}


// ==========================================
// CLIC EN LAS MATERIAS
// ==========================================

materias.forEach(materia => {

    materia.addEventListener("click", function () {

        if (materia.disabled) {
            return;
        }

        const nombre = nombreMateria(materia);


        // Si ya está aprobada
        // permite quitar la aprobación
        if (estaAprobada(nombre)) {

            materiasAprobadas =
                materiasAprobadas.filter(
                    materia => materia !== nombre
                );

            materia.classList.remove("aprobada");

        }

        // Si no está aprobada
        // la marcamos como aprobada
        else {

            materiasAprobadas.push(nombre);

            materia.classList.add("aprobada");

        }


        // Guardar
        localStorage.setItem(
            "materiasAprobadas",
            JSON.stringify(materiasAprobadas)
        );


        // Actualizar desbloqueos
        actualizarMaterias();

        actualizarProgreso();

    });

});


// ==========================================
// BARRA DE PROGRESO
// ==========================================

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


    if (barraProgreso) {

        barraProgreso.style.width =
            progreso + "%";

    }


    if (porcentaje) {

        porcentaje.textContent =
            progreso + "%";

    }

}


// ==========================================
// INICIAR
// ==========================================

materias.forEach(materia => {

    const nombre = nombreMateria(materia);

    if (estaAprobada(nombre)) {
        materia.classList.add("aprobada");
    }

});

actualizarMaterias();
actualizarProgreso();
