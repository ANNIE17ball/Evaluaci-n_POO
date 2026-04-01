// Verificador de conexión JS 
console.log(`funciona...༄.°`)



// 1. Módulo de Tesorería: Pago de Permisos (Cálculos y Retorno)

// Función secundaria para conseguir el 85% (Parte lógica principal)
function mayor(numero) {
    return numero * 0.85;
};

// Función secundaria para conseguir el 95% (Parte lógica principal)
function menor(numero) {
    return numero * 0.95;
};

// Función principal para ingresar los montos del vecino (Variables, conexiones y lógica secundaria)
function monto() {
    const container = document.getElementById(`resultado1`);
    const resultado = document.getElementById(`pantalla1`);
    const input = document.getElementById(`val1`);
    let monto_vecino = parseInt(input.value);

    if (monto_vecino == "" || isNaN(monto_vecino)) {
        resultado.textContent = `Por favor ingresar monto valido`;
    } else {
        if (monto_vecino > 70000) {
            let mas = mayor(monto_vecino);
            resultado.textContent = `El monto total a pagar es $${mas}`;
        } else if (monto_vecino <= 70000) {
            let menos = menor(monto_vecino);
            resultado.textContent = `El monto total a pagar es $${menos}`;
        }
    }

    container.classList.remove(`d-none`);
    document.getElementById(`val1`).value = "";
};



// 2. Módulo de Salud: Fila de Vacunación (Arreglos y Prioridad)

// Variable "lista", donde se guardaran los pacientes
let lista = [];

// Función secundaria para agregar pacientes normales (Parte lógica principal)
function agregarNormal(paciente) {
    lista.push(paciente);
    return lista;
};

// Función principal para agregar pacientes normales (Variables, conexiones y lógica secundaria)
function pacienteNormal() {
    const container = document.getElementById(`resultado2`);
    const resultado = document.getElementById(`pantalla2`);
    const input = document.getElementById(`val2`);
    let resultadoInput = input.value;

    if (resultadoInput == "") {
        resultado.innerHTML = "Por favor ingresar valores válidos";
    } else {
        let result = agregarNormal(resultadoInput);

        let listaHTML = `<ol>`;
        for (let i = 0; i < lista.length; i++) {
            listaHTML += `<li>${lista[i]}</li>`
        }
        listaHTML += `</ol>`;

        resultado.innerHTML = listaHTML;
    }

    input.value = "";
    container.classList.remove("d-none");
};

// Función secundaria para agregar pacientes urgentes (Parte lógica principal)
function agregarUrgente(paciente) {
    lista.unshift(paciente);
    return lista;
};

// Función principal para agregar pacientes urgentes (Variables, conexiones y lógica secundaria)
function pacienteUrgente() {
    const container = document.getElementById(`resultado2`);
    const resultado = document.getElementById(`pantalla2`);
    const input = document.getElementById(`val2`);
    let resultadoInput = input.value;

    if (resultadoInput == "") {
        resultado.innerHTML = "Por favor ingresar valores válidos";
    } else {
        let result = agregarUrgente(resultadoInput);

        let listaHTML = `<ol>`;
        for (let i = 0; i < lista.length; i++) {
            listaHTML += `<li>${lista[i]}</li>`
        }
        listaHTML += `</ol>`;

        resultado.innerHTML = listaHTML;
    }
    input.value = "";
    container.classList.remove("d-none");
};



// 3. Módulo de Subsidios: Buscador de Beneficiarios (Ciclos e If)

// Matríz con arreglos de las personas y su RUT
let beneficiarios = [
    ["maria", "44.987.456-0"],
    ["pedro", "89.537.638-1"],
    ["juan", "76.425.857-k"],
    ["diego", "63.778.378-3"],
    ["gabriela", "73.489.523-6"],
    ["susan", "98.342.615-7"]
];

// Función secundaria para verificar si se encuentra la persona (Parte lógica principal)
function verificar(persona) {
    let nombre = persona.toLowerCase();

    for (let i = 0; i < beneficiarios.length; i++) {

        for (let e = 0; e < beneficiarios[i].length; e++) {
            console.log(beneficiarios[i][e]);
            if (beneficiarios[i][e] == nombre) {
                return `Beneficiario Verificado`;
            }
        }
    }

    return `No registrado`;
};

// Funcion principal para ingresar el nombre o RUT de la persona (Variables, conexiones y lógica secundaria)
function subsidio() {
    console.log(beneficiarios);
    const container = document.getElementById(`resultado3`);
    const resultado = document.getElementById(`pantalla3`);
    const input = document.getElementById(`val3`);

    if (input.value == "") {
        resultado.textContent = `Por favor ingresar valor válido`;
    } else {
        let beneficio = verificar(input.value);
        resultado.textContent = beneficio;
    }
    container.classList.remove(`d-none`);
    document.getElementById(`val3`).value = "";
};