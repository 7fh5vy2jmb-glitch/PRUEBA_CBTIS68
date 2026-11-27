function calcularIMC(f) {
  // 1. Lectura directa de los campos mediante 'this.form' (sin DOM)
  let pesoTexto = f.peso.value.trim();
  let estaturaTexto = f.estatura.value.trim();

  let peso = parseFloat(pesoTexto);
  let estatura = parseFloat(estaturaTexto);

  // 2. Validación de datos
  let errores = [];

  if (pesoTexto === "" || isNaN(peso) || peso <= 0 || peso > 500) {
    errores.push("- Ingresa un peso válido en kilogramos (mayor a 0 y menor a 500 kg).");
  }

  if (estaturaTexto === "" || isNaN(estatura) || estatura < 0.5 || estatura > 2.8) {
    errores.push("- Ingresa una estatura válida en metros (ejemplo: 1.70, entre 0.50 m y 2.80 m).");
  }

  if (errores.length > 0) {
    alert("Corrige los siguientes datos antes de calcular:\n\n" + errores.join("\n"));
    return;
  }

  // 3. Cálculo del IMC: peso / (estatura ^ 2)
  let imc = peso / (estatura * estatura);
  let imcRedondeado = imc.toFixed(2);
  let categoria = "";

  if (imc < 18.5) {
    categoria = "Bajo peso";
  } else if (imc >= 18.5 && imc < 25) {
    categoria = "Peso normal";
  } else if (imc >= 25 && imc < 30) {
    categoria = "Sobrepeso";
  } else {
    categoria = "Obesidad";
  }

  // 4. Mostrar resultado y limpiar el formulario
  alert(
    "=== RESULTADO DEL IMC ===\n\n" +
    "Peso: " + peso + " kg\n" +
    "Estatura: " + estatura + " m\n" +
    "IMC calculado: " + imcRedondeado + "\n" +
    "Categoría: " + categoria
  );

  f.reset();
}

function salir() {
  if (confirm("¿Seguro que deseas salir de la calculadora de IMC?")) {
    document.open();
    window.close();
  }
}
