
const pantalla = document.getElementById('pantalla'); 
const botones = document.querySelectorAll('.calculadora button'); 
let resultadoCalculado = false; 
let expresionActual = '';

// Añade un evento de clic a cada botón de la calculadora
botones.forEach(boton => {
    boton.addEventListener('click', () => {
        const valor = boton.textContent;
        const clase = boton.className;
        if (pantalla.value === 'Error' && valor !== 'C') {
            limpiarPantalla();
        }
        if (clase.includes('limpiar') || valor === 'C') {
            limpiarPantalla();
        } 
        else if (valor === '⌫') {
            retroceso();
        } 
        else if (clase.includes('igual')) {
            calcularResultado();
        } 
        else if (valor === '%') {
            aplicarPorcentaje();
        } 
        else {
            agregarValor(valor);
        }
    });
});

// limpiar completamente la pantalla y restablecer el estado de la calculadora
function limpiarPantalla() {
    pantalla.value = '';           // Vacía el campo de visualización
    expresionActual = '';          // Reinicia la expresión interna
    resultadoCalculado = false;    // Indica que no hay un resultado vigente
}

//eliminar el último carácter de la pantalla
function retroceso() {
    if (pantalla.value) {
        pantalla.value = pantalla.value.slice(0, -1);
    }
    resultadoCalculado = false; 
}

//para agregar un valor (número, operador o punto) a la pantalla con lógica de validación
function agregarValor(valor) {
    if (resultadoCalculado) {
        // Verifica si el valor actual es un operador (+, −, ×, ÷)
        const esOperador = ['+', '−', '×', '÷'].includes(valor);
        if (!esOperador) {
            pantalla.value = '';
        }
        resultadoCalculado = false; 
    }
    const ultimoChar = pantalla.value.slice(-1);
    const esOperadorActual = ['+', '−', '×', '÷'].includes(valor);
    const esUltimoOperador = ['+', '−', '×', '÷'].includes(ultimoChar);
    if (esOperadorActual && esUltimoOperador) {
        pantalla.value = pantalla.value.slice(0, -1) + valor;
    } 
    else if (valor === '.' && ultimoChar === '.') {
        return;
    }
    else {
        pantalla.value += valor;
    }
}

//calcular y mostrar el porcentaje del valor
function aplicarPorcentaje() {
    let expresion = pantalla.value;
    if (!expresion) return;
    try {
        expresion = expresion.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
        let resultado = eval(expresion);
        pantalla.value = resultado / 100;
        resultadoCalculado = true;
    } catch (e) {
        pantalla.value = 'Error';
        resultadoCalculado = true;
    }
}

//evaluar y mostrar el resultado de la expresión en la pantalla
function calcularResultado() {
    let expresion = pantalla.value;
    if (!expresion) return;
    try {
        expresion = expresion.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
        let resultado = eval(expresion);
        if (Number.isFinite(resultado)) {
            pantalla.value = resultado;
        } else {
            pantalla.value = 'Error'; 
        }
        resultadoCalculado = true;
    } catch (e) {
        pantalla.value = 'Error';
        resultadoCalculado = true;
    }
}