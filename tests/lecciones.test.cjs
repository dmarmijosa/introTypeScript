const assert = require('node:assert/strict');
const { test } = require('node:test');
const { spawnSync } = require('node:child_process');
const { readdirSync, readFileSync } = require('node:fs');
const { join } = require('node:path');

const raiz = join(__dirname, '..');
const carpetaLecciones = join(raiz, 'dist', 'typescript');

function ejecutarLeccion(nombreArchivo) {
    const resultado = spawnSync(process.execPath, [join(carpetaLecciones, nombreArchivo)], {
        encoding: 'utf8',
        timeout: 5000
    });
    assert.ifError(resultado.error);
    assert.equal(resultado.status, 0, resultado.stderr);
    return resultado;
}

test('las diez lecciones compiladas se ejecutan sin errores', () => {
    const archivos = readdirSync(carpetaLecciones).filter(nombre => nombre.endsWith('.js'));
    assert.equal(archivos.length, 10);
    for (const nombreArchivo of archivos) ejecutarLeccion(nombreArchivo);
    const html = readFileSync(join(raiz, 'index.html'), 'utf8');
    for (const nombreArchivo of archivos) {
        assert.ok(html.includes(`src="dist/typescript/${nombreArchivo}"`), nombreArchivo);
    }
});

test('las promesas ilustran saldo, exceso e importe negativo', () => {
    const resultado = ejecutarLeccion('promesas-avanzado.js');
    assert.match(resultado.stdout, /Me queda 500/);
    assert.match(resultado.stderr, /No hay suficiente dinero/);
    assert.match(resultado.stderr, /El importe debe ser positivo y finito/);
});

test('la fecha realmente se asigna y el método de cuartel es distinto', () => {
    assert.match(ejecutarLeccion('tipos.js').stdout, /^true/m);
    assert.match(ejecutarLeccion('interfaces.js').stdout, /al cuartel/);
});

test('la función flecha conserva el contexto del objeto', () => {
    assert.match(ejecutarLeccion('flecha.js').stdout, /hulk smash!!/);
});
