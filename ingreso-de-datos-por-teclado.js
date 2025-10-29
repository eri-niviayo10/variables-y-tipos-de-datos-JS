// Ingreso de datos por teclado
// Usar prompt() para pedir datos al usuario.

// ejercicio 1
//  •Pide al usuario su año de nacimiento con prompt()
//  •Calcula su edad
//  •Muestra

const prompt = require('prompt-sync')({ sigint: true });
console.log("\n--- Sección 2: Ejercicio 1 (Calculadora de Edad) ---")
let anioNacimiento = prompt("Escribe tu año de nacimiento: ");
let anioActual = new Date().getFullYear();
let edadCalculada = anioActual - anioNacimiento;
console.log(`Tu edad aproximada es: ${edadCalculada} años.`);

// Ejercicio 2
// •Pide dos números con prompt()
// •Convierte los datos a número.
// •Muestra la suma en consola.

console.log("\n--- Sección 2: Ejercicio 2 (Suma de Números) ---");
console.log("\n--- Sección 2: Ejercicio 2 (Suma de Números) ---");
let num1 = prompt("Escribe el primer número para sumar: "); 
let num2 = prompt("Escribe el segundo número para sumar: ");
let suma = parseInt(num1) + parseInt(num2);
console.log("La suma de los números es:", suma);