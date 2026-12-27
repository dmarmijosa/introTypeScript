(() => {
    const miFuncion = function (texto: string) {
        return texto;
    };

    const miFuncionF = (texto: string) => texto.toUpperCase();
    const sumarN = function (primerNumero: number, segundoNumero: number) {
        return primerNumero + segundoNumero;
    };
    const sumarN2 = (primerNumero: number, segundoNumero: number) =>
        primerNumero + segundoNumero;

    console.log(miFuncion('normal'));
    console.log(miFuncionF('normal'));
    console.log(sumarN(2, 6));
    console.log(sumarN2(2, 6));

    const hulk = {
        nombre: 'hulk',
        smash() {
            // La función flecha conserva el this del método.
            setTimeout(() => console.log(`${this.nombre} smash!!`), 1000);
        }
    };
    hulk.smash();
})();
