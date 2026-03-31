console.log(`funciona...༄.°`)

// 1. Módulo de Tesorería: Pago de Permisos (Cálculos y Retorno)
// El vecino ingresa el monto de su permiso de circulación para saber cuánto pagará tras el descuento municipal.
// Lógica: Si el monto es mayor a $70.000, el descuento es del 15%. Si es menor, es del 5%.
// Regla: La Función Principal debe mostrar el total a pagar con un signo de peso ($).

function mayor(numero) {  //funcion secundaria para conseguir el 85%
    return numero * 0.85;
};

function menor(numero) { //funcion secundaria para conseguir el 95%
    return numero * 0.95;
};

//funcion principal para ingresar los montos del vecino
function monto() {
    const container = document.getElementById(`resultado1`); // <-- Obtenemos el elemento con el id resultado1
    const resultado = document.getElementById(`pantalla1`); // <-- Obtenemos el elemento con el id pantalla1
    const input = document.getElementById(`val1`); // <-- Obtenemos el elemento con el id val1
    let monto_vecino = parseInt(input.value); // <-- Guardamos el valor numerico del input

    if (monto_vecino == "" || isNaN(monto_vecino)) { // <-- En caso de que el input este vacio mostrara un error
        resultado.textContent = `Por favor ingresar monto valido`;
    } else { // <-- Si el input no esta vacio pasara al siquiente comparador
        if (monto_vecino > 70000) { // <-- Si el monto ingresado es mayor a 7000
            let mas = mayor(monto_vecino);
            resultado.textContent = `El monto total a pagar es $${mas}`;
        } else if (monto_vecino <= 70000) { // <-- Si el monto ingresado es meenor o igual a 70000
            let menos = menor(monto_vecino);
            resultado.textContent = `El monto total a pagar es $${menos}`;
        }
    }

    container.classList.remove(`d-none`); // <-- Removemos la "inbisivilidad" del contenedor y lo volvemos visible
    document.getElementById(`val1`).value = ""; // <-- Limpiamos el valor que quedo en el input
};

// 2. Módulo de Salud: Fila de Vacunación (Arreglos y Prioridad)

let lista = ["mateo", "sofía", "lucian"]; // <-- Lista a la que se agregan los pacientes

// Funcion principal para agregar pacientes normales
function agregarNormal(paciente) {
    lista.push(paciente)
    return lista
}

function pacienteNormal() {
    const container = document.getElementById(`resultado2`);
    const resultado = document.getElementById(`pantalla2`);
    const input = document.getElementById(`val2`);
    let resultadoInput = input.value;

    let result = agregarNormal(resultadoInput);

    let listaHTML = `<ol>`;
    for (let i = 0; i < lista.length; i++) {
        listaHTML += `<li>${lista[i]}</li>`
    }
    listaHTML = `</ol>`;

    resultado.innerHTML = listaHTML;
    input.value = "";
    container.classList.remove("d-none");
}


/* Módulo de Subsidios: Buscador de Beneficiarios (Ciclos e If)
Verificar si un RUT o nombre está en el listado de entrega de beneficios.
Lógica: Tener un arreglo con al menos 6 nombres. Usar un ciclo for para buscar si el dato ingresado existe en la lista.
Regla: La función debe devolver "Beneficiario Verificado" o "No registrado".
 */
let beneficiarios = [
    ["maria", "44.987.456-0"],
    ["pedro", "89.537.638-1"],
    ["juan", "76.425.857-k"],
    ["diego", "63.778.378-3"],
    ["gabriela", "73.489.523-6"],
    ["susan", "98.342.615-7"]
];

function verficar(persona) {
    let nombre = persona.toLowerCase();
    for (let i = 0; i < beneficiarios.length; i++) {
        for (let e = 0; e < beneficiarios[i].length; e++) {
            console.log(beneficiarios[i][e]);
            if (beneficiarios[i][e] == nombre) {
                return `Beneficiario Verificado`;
            } else {
                return `No registrado`;
            }
        }
    }
}

function subsidio() {
    console.log(beneficiarios);
    const container = document.getElementById(`resultado3`);
    const resultado = document.getElementById(`pantalla3`);
    const input = document.getElementById(`val3`);

    if (input.value == "") {
        resultado.textContent = `Por favor ingresar valor valido`;
    } else {
        let beneficio = verficar(input.value);
        resultado.textContent = beneficio;
    }
    container.classList.remove(`d-none`);
    document.getElementById(`val3`).value = "";
}