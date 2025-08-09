function procesarNotas(){
  let mayor7 = 0, entre4y7 = 0, menor4 = 0;
  let sumaTotal = 0, totalNotas = 0;

  while (true) {
    let nota = parseFloat(prompt('Ingrese nota (0 a 10, escriba 0 para terminar):'));

    if (nota === 0) break;
    if (isNaN(nota) || nota < 0 || nota > 10) {
      alert('Nota inválida. Debe estar entre 0 y 10.');
      continue;
    }

    if (nota > 7) mayor7++;
    else if (nota >= 4) entre4y7++;
    else menor4++;

    sumaTotal += nota;
    totalNotas++;
  }

  let promedio = totalNotas ? (sumaTotal / totalNotas) : 0;
  let mensaje = "";

  if (promedio > 7 && promedio <= 10) mensaje = "Promocionado";
  else if (promedio >= 4 && promedio < 7) mensaje = "Regular";
  else if (promedio > 0 && promedio < 4) mensaje = "Reprobado";
  else if (promedio < 0 || promedio > 10) mensaje = "Error en el promedio";
  else mensaje = "No se ingresaron notas válidas.";

  document.getElementById('resultado').innerHTML =
    `<p>Promedio: ${promedio.toFixed(2)}</p>
     <p>${mensaje}</p>
     <p>Notas mayores a 7: ${mayor7}</p>
     <p>Notas entre 4 y 7: ${entre4y7}</p>
     <p>Notas menores a 4: ${menor4}</p>`;
}

procesarNotas();