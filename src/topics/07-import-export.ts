import { taxCalculation } from './06-function-destructuring';

interface Product {
    description: string;
    price: number;
}

const shoppingCart: Product[] = [
    {
        description: 'Nokia',
        price: 1500
    },
    {
        description: 'iPad Air',
        price: 7500
    }
];


// Tax = 15%
const [total, tax] = taxCalculation({
    products: shoppingCart,
    tax: 0.15
});

console.log('Total', total);
console.log('Tax', tax);