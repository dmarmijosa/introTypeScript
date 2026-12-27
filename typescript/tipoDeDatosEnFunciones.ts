(() => {
    const sumar = (primerNumero: number, segundoNumero: number): number =>
        primerNumero + segundoNumero;

    const obtenerSaludo = (): string => 'Hola Danny';

    const obtenerMensaje = (): Promise<string> =>
        Promise.resolve('Then es para ejecutar cuando todo está bien');

    console.log(sumar(2, 6));
    console.log(obtenerSaludo());
    obtenerMensaje().then(mensaje => console.log(mensaje.toLowerCase()));
})();
