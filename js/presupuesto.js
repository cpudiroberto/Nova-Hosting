/* ============================
   VALIDACIONES DE CONTACTO
============================ */

function validarContacto() {
    const nombre = document.getElementById("nombre").value.trim();
    const apellidos = document.getElementById("apellidos").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const email = document.getElementById("email").value.trim();

    const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúñÑ]+$/;
    const soloNumeros = /^[0-9]+$/;
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!soloLetras.test(nombre)) return false;
    if (!soloLetras.test(apellidos)) return false;
    if (!soloNumeros.test(telefono) || telefono.length !== 9) return false;
    if (!emailValido.test(email)) return false;

    return true;
}

/* ============================
   CÁLCULO DEL PRESUPUESTO
============================ */

function calcularPresupuesto() {
    let total = parseFloat(document.getElementById("producto").value);

    // Extras seleccionados
    document.querySelectorAll(".extra:checked").forEach(extra => {
        total += parseFloat(extra.value);
    });

    // Descuento por plazo
    const plazo = parseInt(document.getElementById("plazo").value);
    let descuento = 0;

    if (plazo >= 6 && plazo < 12) descuento = 0.05;   // 5%
    if (plazo >= 12 && plazo < 24) descuento = 0.10;  // 10%
    if (plazo >= 24) descuento = 0.15;                // 15%

    total -= total * descuento;

    document.getElementById("total").textContent = total.toFixed(2) + "€";
}

/* ============================
   EVENTOS DE ACTUALIZACIÓN
============================ */

document.getElementById("producto").addEventListener("change", calcularPresupuesto);
document.getElementById("plazo").addEventListener("input", calcularPresupuesto);

document.querySelectorAll(".extra").forEach(extra => {
    extra.addEventListener("change", calcularPresupuesto);
});

// Inicial
calcularPresupuesto();

/* ============================
   ENVÍO DEL FORMULARIO
============================ */

document.getElementById("formPresupuesto").addEventListener("submit", function(e) {
    const condiciones = document.getElementById("condiciones").checked;

    if (!validarContacto() || !condiciones) {
        alert("Debes completar todos los campos correctamente y aceptar las condiciones.");
        e.preventDefault();
    }
});
