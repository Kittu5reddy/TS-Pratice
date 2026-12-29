// 4. Shopping Cart Add products, calculate subtotal and total quantity.
import type { Product } from '../src/q3'
type ShoppingCart = {
    products: Product[],
    subTotal: number,
    quantity: number
}


let shoppingCart: ShoppingCart = {
    products: [
        { name: "Iphone", price: 140000, quantity: 2 },
        { name: "Ipad", price: 200000, quantity: 1 },
        { name: "Mac", price: 340000, quantity: 4 }
    ],
    quantity: 0,
    subTotal: 0
}

for (const element of shoppingCart.products) {
    shoppingCart.subTotal += element.price
    shoppingCart.quantity += element.quantity
}
console.log(shoppingCart);
