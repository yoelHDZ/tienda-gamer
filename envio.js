export function calcularEnvio(productos){
    if (productos < 3){
        return "NO SE PERMITEN COMPRAS MENORES A 3 PRODUCTOS";
    } else if (productos >= 3 && productos < 10) {
        return "COSTO DE ENVIO: $15 USD"
    } else if (productos>10){
        return "ENVIO GRATIS";
    }
}