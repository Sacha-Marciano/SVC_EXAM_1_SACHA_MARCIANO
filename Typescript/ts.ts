interface Product  {
    id : number,
    name : string,
    price : number
    isAvailable : boolean
}

type Products = Product[]

function sortAvailableProducts(products : Products) : Products{

   let availableProducts : Products = products.filter(product => product.isAvailable);

   availableProducts.sort((a : Product , b : Product ) => a.price - b.price)

   return availableProducts;

}

const products : Products = [

{id: 1, name: 'Laptop', price: 1000, isAvailable: true},

{id: 1, name: 'Keyboard', price: 100, isAvailable: false},

{id: 1, name: 'Mouse', price: 50, isAvailable: true},
]

console.log(sortAvailableProducts(products))