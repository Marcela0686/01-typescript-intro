

export function identity<T>(arg: T): T {

  return arg;
}

const amIString = identity<string>("Hello, Generics!");
const amINumber = identity<number>(42);
const amIArray = identity<number[]>([1, 2, 3, 4, 5]);

console.log(amIString.search("Generics"));
console.log(amINumber.toFixed(2));
console.log(amIArray.join(", "));
