/*

Homework: Types===== Código de TypeScript para practicar tipos, interfaces y funciones.

*/

interface SuperHero {
    name: string;
    age: number;
    address: {
        street: string;
        city: string;
        pais: string;
    };
    showAddress: () => string;
}


const superHeroe: SuperHero = {
     name: 'Spider-Man',
     age: 30,
     address: {
         street: 'Queens Boulevard',
         city: 'New York',
         pais: 'USA'
     },
     showAddress() {
         return `${this.name} vive en ${this.address.street}, ${this.address.city}, ${this.address.pais}`;
     }

}
   

const address = superHeroe.showAddress();
console.log(address);

export {};