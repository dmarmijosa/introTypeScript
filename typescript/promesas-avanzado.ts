(() => {
    // Ejemplo didáctico: cada llamada parte de un saldo simulado de 1000.
    const retirarDinero = (montoRetirar: number): Promise<number> => {
        const saldoInicial = 1000;
        return new Promise((resolve, reject) => {
            if (!Number.isFinite(montoRetirar) || montoRetirar <= 0) {
                reject(new Error('El importe debe ser positivo y finito'));
            } else if (montoRetirar > saldoInicial) {
                reject(new Error('No hay suficiente dinero'));
            } else {
                resolve(saldoInicial - montoRetirar);
            }
        });
    };

    for (const montoRetirar of [500, 1500, -50]) {
        retirarDinero(montoRetirar)
            .then(saldoRestante => console.log(`Me queda ${saldoRestante}`))
            .catch(error => console.warn(error.message));
    }
})();
