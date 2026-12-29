// 3. Product Inventory Create an array of products with name, price and quantity.

type Product = {
    name: string;
    price: number;
    quantity: number;
};

const products: Array<Product> = [
    { name: "Iphone", price: 140000, quantity: 2 },
    { name: "Ipad", price: 200000, quantity: 1 },
    { name: "Mac", price: 340000, quantity: 4 }
];

products.push({
    name: "Iwatch",
    price: 49000,
    quantity: 1
})


export type { Product }