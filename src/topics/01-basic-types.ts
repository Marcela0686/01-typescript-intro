//Esto es un MODULO del archivo 01-basic-types.ts, 
// se exporta un objeto vacio para que el archivo sea 
// reconocido como un modulo por TypeScript. Esto es 
// necesario para evitar conflictos de nombres y para 
// organizar el código en diferentes archivos.

const name = 'Strider';
let hpPoints: number | 'FULL' = 95;
const isAlive: boolean = true;

hpPoints = 'FULL';


console.log({
    name, hpPoints, isAlive
});

export {};
