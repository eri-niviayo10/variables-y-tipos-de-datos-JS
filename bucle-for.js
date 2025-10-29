// Bucle for
//  •Repetir código un número exacto de veces.
// Ejercicio 1
//  •Usa un for para imprimir los números del 1 al 10 en consola

console.log("\n--- Sección 5: Ejercicio 1 (Contador For) ---");
for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// Ejercicio 2
// •Pide un número con prompt().
//  •Usa un for para mostrar la tabla de multiplicar de ese número (del 1 al 10)

console.log("\n--- Sección 5: Ejercicio 2 (Tabla de Multiplicar) ---");
let tablaNumeroStr = prompt("Escribe un número para ver su tabla de multiplicar (del 1 al 10): ");
let tablaNumero = parseInt(tablaNumeroStr);
console.log(`\nTabla del ${tablaNumero}:`);
for (let i = 1; i <= 10; i++) {
    let resultado = tablaNumero * i;
    console.log(`${tablaNumero} x ${i} = ${resultado}`);
}
