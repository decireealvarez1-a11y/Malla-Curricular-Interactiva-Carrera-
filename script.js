// ==========================================
// MALLA CURRICULAR - DESBLOQUEO POR MATERIA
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
// MATERIAS APROBADAS
// ==========================================

let materiasAprobadas =
    JSON.parse(localStorage.getItem("materiasAprobadas")) || [];


// ==========================================
// CONVERTIR DATOS ANTIGUOS
// ==========================================

// El código anterior guardaba números.
// Los convertimos a nombres si todavía existen.

if (
    materiasAprobadas.length > 0 &&
    typeof materiasAprobadas[0] === "number"
) {

    materiasAprobadas = materiasAprobadas
        .map(indice => {

            if (materias[indice]) {
                return obtenerNombre(materias[indice]);
            }

            return null;
        })
        .filter(Boolean);

    guardar();

}


// ==========================================
// OBTENER SOLO EL NOMBRE
// ==========================================

function obtenerNombre(materia) {

    const titulo =
        materia.querySelector("span");

    if (titulo) {
        return titulo.textContent.trim();
    }

    // Si no existe span, tomar el primer texto
    // antes de "Código"

    let texto = materia.textContent.trim();

    texto = texto.split("Código")[0];

    return texto
        .replace("✓ Aprobada", "")
        .replace("🔒", "")
        .trim();
}


// ==========================================
// GUARDAR
// ==========================================

function guardar() {

    localStorage.setItem(
        "materiasAprobadas",
        JSON.stringify(materiasAprobadas)
    );

}


// ==========================================
// ¿ESTÁ APROBADA?
// ==========================================

function estaAprobada(nombre) {

    return materiasAprobadas.includes(nombre);

}


// ==========================================
// ¿ESTÁ DESBLOQUEADA?
// ==========================================

function estaDesbloqueada(nombre) {

    if (!prerrequisitos[nombre]) {
        return true;
    }

    return estaAprobada(
        prerrequisitos[nombre]
    );

}


// ==========================================
// ACTUALIZAR MATERIAS
// ==========================================

function actualizarMaterias() {

    materias.forEach(materia => {

        const nombre = obtenerNombre(materia);

        // Quitar bloqueo antiguo de semestre
        const semestre =
            materia.closest(".semestre");

        if (semestre) {
            semestre.classList.remove("bloqueado");
        }


        // -------------------------------
        // APROBADA
        // -------------------------------

        if (estaAprobada(nombre)) {

            materia.disabled = false;
            materia.classList.add("aprobada");
            materia.classList.remove("bloqueada");

            return;
        }


        // -------------------------------
        // DESBLOQUEADA
        // -------------------------------

        if (estaDesbloqueada(nombre)) {

            materia.disabled = false;
            materia.classList.remove("bloqueada");

        }


        // -------------------------------
        // BLOQUEADA
        // -------------------------------

        else {

            materia.disabled = true;
            materia.classList.add("bloqueada");

        }

    });

}


// ==========================================
// CLIC EN MATERIAS
// ==========================================

materias.forEach(materia => {

    materia.addEventListener("click", () => {

        if (materia.disabled) {
            return;
        }

        const nombre = obtenerNombre(materia);


        // Aprobar
        if (!estaAprobada(nombre)) {

            materiasAprobadas.push(nombre);

            materia.classList.add("aprobada");

        }

        // Desaprobar
        else {

            materiasAprobadas =
                materiasAprobadas.filter(
                    item => item !== nombre
                );

            materia.classList.remove("aprobada");

        }


        guardar();

        actualizarMaterias();

        actualizarProgreso();

    });

});


// ==========================================
// PROGRESO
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
        Math.round(
            (aprobadas / total) * 100
        );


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

actualizarMaterias();

actualizarProgreso();
