//La idea es hablar más de los compuestos que tiene JavaScript, 
// como los objetos, arrays, funciones, etc.
//Pero recordar que estamos en typescript y nos ayudará a 
// definir tipos para estos compuestos, y los objetos luzcan 
// de la manera que queremos, con las propiedades que 
// queremos, y con los tipos de datos que queremos.

//Vamos a crear un objeto con las habilidades de un personaje, cómo el del señor de los anillos.

const skills: string[] = ['Fireball', 'Heal', 'Lightning Bolt']; //Array de strings


interface Character {
    name: string;
    hp: number;
    skills: string[];
    hometown?: string; //Propiedad opcional

}


//Ahora vamos a crear un objeto con las habilidades de un personaje, cómo el del señor de los anillos.
export const strider: Character = {
    name: 'Strider',
    hp: 100,
    skills: skills,
};


strider.hometown = 'Rivendell'; //Agregamos una propiedad opcional


console.table(strider);