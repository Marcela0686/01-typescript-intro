function MyClassDecorator<T extends { new(...args: any[]): {} }>(constructor: T) {
    return class extends constructor {
        newProperty = "new property";
        hello = "override";
    }
}





@MyClassDecorator
export class SuperClass {
    
    public myProperty: string = 'Hello World';

    print() {
        console.log(this.myProperty);
    }
}

console.log(SuperClass);

const myInstance = new SuperClass();
console.log(myInstance);

//No se necesitan decoradores para propiedades, 
// pero se pueden usar. Se usan para metodos y 
// clases.