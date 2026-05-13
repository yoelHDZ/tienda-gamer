export function esVIP(productos, total){
    if (productos > 20 && total > 1000){
        return "*** Eres VIP ***";
    } else {
        return "*** Lo siento no eres VIP ***";
    }
}