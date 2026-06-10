
interface Product {
    description: string;
    price: number;
}

const phone: Product = {
    description: 'Nokia',
    price: 1500
}   

const tablet: Product = {
    description: 'iPad Air',
    price: 7500
}



interface TaxCalculationOptions {
    tax: number;
    products: Product[];
    taxFree?: boolean;
}


function taxCalculation(options: TaxCalculationOptions): [number, number] {
   
    let total = 0;

    options.products.forEach( ({ price }) => {
        total += price;
    });

    
    return [total, total * options.tax];
}


const shopingCart: Product[] = [phone, tablet];

const [total, tax] = taxCalculation({
    products: shopingCart, 
    tax: 0.15
});

console.log('Total', total);
console.log('Tax', tax);


//Desestructuración del párrafo del 30 al 32



export {};
//Desestructuración de funciones es básicamente lo mismo que hemos ido haciendo con los
//objetos pero con funciones. Se pueden omitir elementos usando comas.
//Se usaran llaves normales en vez de llaves cuadradas. Se pueden usar el operador rest para obtener el resto de los elementos en un nuevo arreglo. 