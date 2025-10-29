// 4. Bucle while
// Ejercicio 1
// Repetir código mientras una condición sea verdadera
//  •Pide un número con prompt().
//  •Usa un while para contar desde 1 hasta ese número
//  •Muestra cada número en consola.

console.log("\n--- Sección 4: Ejercicio 1 (Contador While) ---");
let limiteStr = prompt("Escribe un número hasta donde quieres contar (ej: 5): ")
let limite = parseInt(limiteStr);
let contador = 1;
while (contador <= limite) {
    console.log(contador);
    contador++;
}

// Ejercicio 2
//  •Pide una contraseña con prompt()
//  •Usa un while para seguir preguntando hasta que ingrese "1234".
// •Cuando acierte, muestra "Contraseña correcta"

console.log("\n--- Sección 4: Ejercicio 2 (Contraseña While) ---");
const CONTRASENA_CORRECTA = "1234";
let password = "";
while (password !== CONTRASENA_CORRECTA) {
    password = prompt("🔐 Ingresa la contraseña (Pista: 1234): ");
}
console.log("Contraseña correcta");