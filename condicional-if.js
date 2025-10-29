// Condicional if 

console.log("\n--- Sección 3: Ejercicio 1 (Verificación de Edad) ---");
let edadUsuario = prompt("Escribe tu edad: ");
let edadNumero = parseInt(edadUsuario);
if (edadNumero >= 18) {
    console.log("Puedes entrar");
    } else {
        console.log("No puedes entrar");
        }

// Ejercicio 2
//  •Pide un número.
//  •Si es positivo, muestra "Es positivo"
//  •Si es negativo, muestra "Es negativo"
//  •Si es cero, muestra "Es cero"

console.log("\n--- Sección 3: Ejercicio 2 (Positivo, Negativo o Cero) ---");
let numeroCheck = prompt("Escribe un número para verificar si es (+), (-) o cero: ");
let numeroVerificado = parseInt(numeroCheck);
if (numeroVerificado > 0) {
    console.log("Es positivo");
    } else if (numeroVerificado < 0) {
        console.log("Es negativo");
        } else {
            console.log("Es cero");
        }