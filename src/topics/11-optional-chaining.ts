
export interface Passenger {
  name: string;
  children?: string[];
}

const passenger1: Passenger = {
  name: 'Marcelo',
};

const passenger2: Passenger = {
  name: 'Melissa',
  children: ['Marcelo Jr', 'Melissa Jr'],
};

const printChildren = (passenger: Passenger): void => {
  
    const howManyChildren = passenger.children?.length || 0;
  
    console.log(passenger.name + " has " + howManyChildren + " children.");
}

printChildren(passenger1);
printChildren(passenger2);