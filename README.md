# introTypeScript

Ejercicios introductorios de TypeScript: tipos, funciones, argumentos, clases,
desestructuración, interfaces y promesas. Los resultados se muestran en la
consola del navegador.

## Uso local

Requiere Node.js y npm (verificado con Node.js 24).

```bash
npm ci
npm run build
npm test
```

Abre `index.html` desde el navegador y consulta la consola de desarrollo.
La compilación genera `dist/`, que no se versiona. Para recompilar mientras
editas las lecciones, utiliza `npm run watch`.

El proyecto usa TypeScript 5.9.3 con comprobación estricta de tipos y compila
las diez lecciones. No requiere servicios externos; el ejemplo de retirada
de dinero solo utiliza un saldo simulado, sin datos ni operaciones bancarias.
