export function orderRef() {
    const prefix = "CMD"; // Préfixe pour identifier la commande
    const timestamp = Date.now().toString(36).toUpperCase(); // Convertir le timestamp en base36

    return `${prefix}-${timestamp}`;

}