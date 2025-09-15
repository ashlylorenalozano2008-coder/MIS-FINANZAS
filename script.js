let ingresos = 0;
let gastos = 0;

// Función para dar formato con puntos a los números
function formatearNumero(num) {
  return num.toLocaleString("es-CO");
}

function agregarMovimiento() {
  const descripcion = document.getElementById('descripcion').value;
  const montoInput = document.getElementById('monto');
  const monto = parseFloat(montoInput.value.replace(/\./g, "").replace(/,/g, ""));
  const tipo = document.getElementById('tipo').value;

  if (!descripcion || isNaN(monto)) {
    alert('Por favor completa todos los campos.');
    return;
  }

  const historial = document.getElementById('historial');
  const movimiento = document.createElement('div');
  movimiento.classList.add('movimiento');

  if (tipo === 'ingreso') {
    ingresos += monto;
    movimiento.innerHTML = `<span>💖 ${descripcion}</span> 
                            <span class="ingreso">+ $${formatearNumero(monto)}</span>`;
  } else {
    gastos += monto;
    movimiento.innerHTML = `<span>🛒 ${descripcion}</span> 
                            <span class="gasto">- $${formatearNumero(monto)}</span>`;
  }

  historial.prepend(movimiento);
  actualizarResumen();

  // Resetear campos
  document.getElementById('descripcion').value = '';
  montoInput.value = '';
}

// Actualiza ingresos, gastos y balance
function actualizarResumen() {
  document.getElementById('ingresos').textContent = formatearNumero(ingresos);
  document.getElementById('gastos').textContent = formatearNumero(gastos);
  document.getElementById('balance').textContent = formatearNumero(ingresos - gastos);
}

// Formatea automáticamente mientras se escribe el monto
document.getElementById('monto').addEventListener('input', function(e) {
  let valor = e.target.value.replace(/\./g, "").replace(/,/g, "");
  if (!isNaN(valor) && valor !== "") {
    e.target.value = parseInt(valor).toLocaleString("es-CO");
  }
});