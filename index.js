import { calcularEnvio } from "./envio.js";
import { calcularDescuento } from "./descuentos.js";
import { esVIP } from "./vip.js";

/*
let nombre = prompt("Ingrese su nombre");
let productos = parseInt(prompt("Ingrese No. Productos"));
let total = parseFloat(prompt("Monto Total:"))


consolo.log(`Hola ${nombre}`);
console.log(calcularEnvio(productos));
console.log(calcularDescuento(total));

if (esVIP(productos, total)){
    console.log("Es VIP")
}
*/

let nombre = "Nadia";
let productos = 10;
let total = 400;

console.log(`Hola ${nombre}`)
console.log(calcularEnvio(productos));
console.log(calcularDescuento(total));
console.log(esVIP(productos, total));