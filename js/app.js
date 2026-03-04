
// Ej1
function validarNumero(callback) {


  const valor = prompt("Ingresa un número");
  const numero = Number(valor);



  const esValido = !isNaN(numero) && valor.trim() !== "";

  callback(esValido);
}

function mostrarResultado(esValido) {
  if (esValido) {
    console.log("Ud. ingresó un número válido");
  } else {

    console.log("Ud. ingresó caracteres incorrectos");
  }
}




// Ej2
function calcular_y_avisar_despues(numero, callback) {

  let suma = 0;


  for (let i = 1; i <= numero; i++) {
    if (i % 2 !== 0) {
      suma += i;
    }
  }

  setTimeout(function () {
    callback(suma);
  }, 5000);
}



function mostrarResultadoImpares(suma) {
  console.log("El valor de la sumatoria es " + suma + 
              ". Este resultado se obtuvo hace 5 segundos");
}




// Ej3

function calcular_y_avisar_dependiendo(numero, callback, callback_error) {

  let suma = 0;

  for (let i = 1; i <= numero; i++) {
    suma += i;
  }

  console.log("Resultado obtenido:", suma);

  if (suma < 1000) {
    callback(suma);
  } else {
    callback_error(suma);
  }
}

function exito(resultado) {
  console.log("Las sumatorias sucesivas es resultado:", resultado);
}



function error(resultado) {
  console.log("El número sobrepasa el objetivo de la función. Resultado:", resultado);
}