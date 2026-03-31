console.log(`funciona...༄.°`)

// 1. Módulo de Tesorería: Pago de Permisos (Cálculos y Retorno)
// El vecino ingresa el monto de su permiso de circulación para saber cuánto pagará tras el descuento municipal.
// Lógica: Si el monto es mayor a $70.000, el descuento es del 15%. Si es menor, es del 5%.
// Regla: La Función Principal debe mostrar el total a pagar con un signo de peso ($).

function mayor(numero) {
    return numero * 0.75;
};

function menor(numero) {
    return numero * 0.95;
};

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

/* 2. Módulo de Salud: Fila de Vacunación (Arreglos y Prioridad)
Gestión de nombres en la fila de espera del consultorio local.
Lógica: * Botón Normal: Agrega el nombre al final de la lista (push).
Botón Urgencia: Agrega el nombre al inicio de la lista (unshift).
Regla: El resultado debe mostrarse como una lista ordenada en el HTML.
 */
let lista = ["Carlos", "María", "Diego"];
function urgente(paciente) {
    return lista.unshift(paciente);
    console.log("Funciona")
};

function normal(paciente) {
    return lista.push(paciete);
}

function agregarFila() {
    const container = document.getElementById(`resultado2`);
    const resultado = document.getElementById(`pantalla2`);
    const input = document.getElementById(`val2`);
    const normal = document.getElementById(`btnNormal`); // <-- Boton paciente normal
    const urgencia = document.getElementById(`btnUrgencia`) // <-- Boton paciente urgencia
    let urgente = urgente(input.value)
};

/* Módulo de Subsidios: Buscador de Beneficiarios (Ciclos e If)
Verificar si un RUT o nombre está en el listado de entrega de beneficios.
Lógica: Tener un arreglo con al menos 6 nombres. Usar un ciclo for para buscar si el dato ingresado existe en la lista.
Regla: La función debe devolver "Beneficiario Verificado" o "No registrado".
 */
let beneficiarios = [
    "maria", "44.987.456-0",
    "pedro", "89.537.638-1",
    "juan", "76.425.857-k",
    "diego", "63.778.378-3",
    "gabriela", "73.489.523-6",
    "susan", "98.342.615-7"
];

function verificador(winner) {
    for (let i = 0; i < beneficiarios.length - 1; i++) {
        return
    }
};

function subsidio() {
    const container = document.getElementById(`resultado3`);
    const resultado = document.getElementById(`pantalla3`);
    const input = document.getElementById(`val3`);
    let beneficiado = input.value.toLowerCase();

    let beneficio = verificador(beneficiado);
    if (beneficio != "") {
        resultado.textContent = `El usuario ${beneficiado} ha sido verificado`;
    } else {
        resultado.textContent = "No registrado";
    }
    container.classList.remove(`d-none`)
    input.value = "";
};
