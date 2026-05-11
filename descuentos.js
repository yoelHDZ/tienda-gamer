export function calcularDescuento(total){
    if (total<200){
        return `Te faltan ${200-desc} para tener un descuento`;
    } else if(total>=200 && total<500){
        return `Tienes un descuento del 5% Total: ${total*0.95}`
    } else if(total>=500){
        return `Tienes un descuento del 12%. Total: ${total*0.88} `;
    }
}