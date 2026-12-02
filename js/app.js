
const TARIFAS_EQUIPO = {
    E01: { nombreTipo: "Computador de escritorio", tarifa: 30000 },
    E02: { nombreTipo: "Computador portátil", tarifa: 35000 },
    E03: { nombreTipo: "Impresora", tarifa: 25000 },
    E04: { nombreTipo: "Equipo de red", tarifa: 40000 },
    E05: { nombreTipo: "Servidor", tarifa: 60000 }
};

const codigo = document.getElementById("codigo");
const nombre = document.getElementById("nombre");
const tipo = document.getElementById("tipo");
const horas = document.getElementById("horas");
const nivel = document.getElementById("nivel");

const registrar = document.getElementById("registrar");
const mensaje = document.getElementById("mensaje");
const filtro = document.getElementById("filtro");
const buscarCodigo = document.getElementById("buscarCodigo");
const buscar = document.getElementById("buscar");
const resultadoBusqueda = document.getElementById("resultadoBusqueda");

const tablaSolicitudes = document.getElementById("tablaSolicitudes");
const listaNombres = document.getElementById("listaNombres");

const totalSolicitudes = document.getElementById("totalSolicitudes");
const totalAltas = document.getElementById("totalAltas");
const totalHoras = document.getElementById("totalHoras");
const costoTotal = document.getElementById("costoTotal");

const limpiar = document.getElementById("limpiar");


let solicitudes = [];


function calcularPrioridad(nivel) {

    if (nivel <= 2) {
        return "Baja";
    } else if (nivel === 3) {
        return "Media";
    } else {
        return "Alta";
    }

}


function calcularCosto(tipo, horas, prioridad) {

    let tarifa = TARIFAS_EQUIPO[tipo].tarifa;

    let costo = horas * tarifa;

    if (prioridad === "Alta") {
        costo = costo * 1.15;
    }

    return costo;

}


function mostrarSolicitudes(registros) {

    tablaSolicitudes.innerHTML = "";

    if (registros.length === 0) {

        tablaSolicitudes.innerHTML =
            "<tr><td>No hay solicitudes registradas</td></tr>";

    } else {

        for (let i = 0; i < registros.length; i++) {

            tablaSolicitudes.innerHTML +=
                "<tr>" +
                "<td>" + registros[i].codigo + "</td>" +
                "<td>" + registros[i].nombre + "</td>" +
                "<td>" + registros[i].nombreTipo + "</td>" +
                "<td>" + registros[i].horas + "</td>" +
                "<td>" + registros[i].nivel + "</td>" +
                "<td>" + registros[i].prioridad + "</td>" +
                "<td>$" + registros[i].costo + "</td>" +
                "</tr>";

        }

    }

}

function mostrarNombresEquipos() {

    let nombres = solicitudes.map(function(solicitud) {
        return solicitud.nombre;
    });

    listaNombres.textContent = nombres;

}

function actualizarIndicadores() {

    let cantidadSolicitudes = 0;
    let cantidadAltas = 0;
    let cantidadHoras = 0;
    let sumaCostos = 0;

    for (let i = 0; i < solicitudes.length; i++) {

        cantidadSolicitudes++;

        if (solicitudes[i].prioridad === "Alta") {
            cantidadAltas++;
        }

        cantidadHoras = cantidadHoras + solicitudes[i].horas;

        sumaCostos = sumaCostos + solicitudes[i].costo;

    }

    totalSolicitudes.textContent = cantidadSolicitudes;
    totalAltas.textContent = cantidadAltas;
    totalHoras.textContent = cantidadHoras;
    costoTotal.textContent = "$" + sumaCostos;

}

function registrarSolicitud() {

    let codigoNuevo = codigo.value;
    let nombreNuevo = nombre.value;
    let tipoNuevo = tipo.value;
    let horasNuevas = Number(horas.value);
    let nivelNuevo = Number(nivel.value);

    if (
        codigoNuevo === "" ||
        nombreNuevo === "" ||
        tipoNuevo === "" ||
        horas.value === "" ||
        nivel.value === ""
    ) {

        mensaje.textContent = "Todos los campos son obligatorios.";
        return;

    }

    let codigoExiste = solicitudes.find(function(solicitud) {
        return solicitud.codigo === codigoNuevo;
    });

    if (codigoExiste !== undefined) {

        mensaje.textContent = "El código ya existe.";
        return;

    }

    if (horasNuevas <= 0 || horasNuevas % 1 !== 0) {

        mensaje.textContent = "Las horas deben ser un número entero mayor que cero.";
        return;

    }

    if (nivelNuevo < 1 || nivelNuevo > 5 || nivelNuevo % 1 !== 0) {

        mensaje.textContent = "El nivel debe estar entre 1 y 5.";
        return;

    }

    let prioridadNueva = calcularPrioridad(nivelNuevo);

    let costoNuevo = calcularCosto(
        tipoNuevo,
        horasNuevas,
        prioridadNueva
    );

    let solicitud = {
        codigo: codigoNuevo,
        nombre: nombreNuevo,
        tipo: tipoNuevo,
        nombreTipo: TARIFAS_EQUIPO[tipoNuevo].nombreTipo,
        horas: horasNuevas,
        nivel: nivelNuevo,
        prioridad: prioridadNueva,
        costo: costoNuevo
    };

    solicitudes.push(solicitud);

    mostrarSolicitudes(solicitudes);
    mostrarNombresEquipos();
    actualizarIndicadores();

    mensaje.textContent = "Solicitud registrada correctamente.";

    codigo.value = "";
    nombre.value = "";
    tipo.value = "";
    horas.value = "";
    nivel.value = "";

}

function filtrarSolicitudes() {

    let prioridadSeleccionada = filtro.value;

    if (prioridadSeleccionada === "todas") {

        mostrarSolicitudes(solicitudes);

    } else {

        let solicitudesFiltradas = solicitudes.filter(function(solicitud) {
            return solicitud.prioridad === prioridadSeleccionada;
        });

        mostrarSolicitudes(solicitudesFiltradas);

    }

}

function buscarSolicitud() {

    let codigoBuscado = buscarCodigo.value;

    let solicitudEncontrada = solicitudes.find(function(solicitud) {
        return solicitud.codigo === codigoBuscado;
    });

    if (solicitudEncontrada !== undefined) {

        resultadoBusqueda.textContent =
            "Código: " + solicitudEncontrada.codigo +
            " | Equipo: " + solicitudEncontrada.nombre +
            " | Tipo: " + solicitudEncontrada.nombreTipo +
            " | Horas: " + solicitudEncontrada.horas +
            " | Nivel: " + solicitudEncontrada.nivel +
            " | Prioridad: " + solicitudEncontrada.prioridad +
            " | Costo: $" + solicitudEncontrada.costo;

    } else {

        resultadoBusqueda.textContent = "No se encontró la solicitud.";

    }

}

function limpiarRegistros() {

    solicitudes = [];

    mostrarSolicitudes(solicitudes);
    mostrarNombresEquipos();
    actualizarIndicadores();

    mensaje.textContent = "Todos los registros fueron eliminados.";

    resultadoBusqueda.textContent = "";
    buscarCodigo.value = "";
    filtro.value = "todas";

}

registrar.addEventListener("click", registrarSolicitud);

filtro.addEventListener("change", filtrarSolicitudes);

buscar.addEventListener("click", buscarSolicitud);

limpiar.addEventListener("click", limpiarRegistros);


mostrarSolicitudes(solicitudes);
mostrarNombresEquipos();
actualizarIndicadores();
