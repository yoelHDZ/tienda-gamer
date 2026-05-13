//import {agregarProducto} from "./agregaprod.js";
const productos = ["Mouse", "Teclado", "Monitor", "Audifonos"];

console.log(`#### Inventario actual #### `)
for(let i = 0; i<productos.length; i++){
    console.log(productos[i]);
}

function agregarproducto(arreglo,nuevoE){
    productos.push(nuevoE)
    return nuevoE;
}
;
console.log(`Producto Agregado: ${agregarproducto(productos,"Router")}`);
console.log(`#### Inventario actualizado ####
${productos}`);

function eliminarUltimoProducto(){
    productos.pop();
}
console.log(`Producto eliminado: ${productos.pop()}`);
console.log(`#### Inventario actualizado ####
${productos}`);

function reemplazarProducto(index,eliminar, nuevoProducto){
    productos.splice(index,eliminar,nuevoProducto);
}
reemplazarProducto(1, 1, "Antena Exterior WiFi");
console.log(productos);

function buscarProducto(buscar){
    let posicion = productos.indexOf(buscar);
    if(posicion !== -1){
        return `El producuto ${buscar} esta en la posicion ${posicion}`;
    }
         return `Lo siento el producto no existe`
}
console.log(buscarProducto("Monitor"));

function ordenarProductos(){
    productos.sort();
    return productos;
}
console.log(`#### Inventario Ordenado #####`)
console.log(ordenarProductos());

function mostrarCantidad(){
    return productos.length;
}
console.log(`Cantidad Total: ${mostrarCantidad()} productos`);