

export class Person {
    public name: string;
    public address: string;

    constructor(name: string, address: string) {
        this.name = name;
        this.address = address;
    }
}



export class Employee extends Person {
    public salary: number;

    constructor(name: string, 
        address: string, 
        salary: number) 
        {
        super(name, address);
        this.salary = salary;
    }
}

const person1 = new Person('Marce', 'Calle Falsa 123');
const employee1 = new Employee('John', 'Calle Principal 456', 50000);

console.log(person1.name);
console.log(person1.address);
console.log(employee1.name);
console.log(employee1.address);
console.log(employee1.salary);



