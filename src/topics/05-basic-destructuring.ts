//Se definen interfaces pero no hacen nada. Sirve para definir el AudioPlayer pero no se hace nada con él. Es un ejercicio para practicar la creación de interfaces y tipos en TypeScript.
interface AudioPlayer {
    audioVolume: number;
    songDuration: number;
    song: string;
    details: Details;
}

interface Details {
    author: string;
    year: number;


}

const audioPlayer: AudioPlayer = {
    audioVolume: 75,
    songDuration: 240,
    song: 'Bohemian Rhapsody',
    details: {
        author: 'Queen',
        year: 1975
    }
}

const { song:anotherSong, songDuration:duration, 
    details:{author} } = audioPlayer;

console.log(`La canción es ${anotherSong}, 
    dura ${duration} segundos y fue escrita por 
    ${author}.`);

//Desestructuración de arreglos es básicamente lo mismo que hemos ido haciendo con los
//objetos pero con arreglos. Se pueden omitir elementos usando comas.
//Se usaran llaves cuadradas en vez de llaves normales. Se pueden usar el operador rest para obtener el resto de los elementos en un nuevo arreglo.

const [, , , , Oracle]: string[] = ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite', 'Oracle'];

console.log('Bases de datos:', Oracle);


export {};