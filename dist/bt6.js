"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getProductinfromation(product) {
    let totalPrice = product.price;
    if (product.discount) {
        totalPrice -= product.discount;
    }
    return totalPrice;
}
function displayProductInfo(product) {
    console.log(`Product ID: ${product.id}`);
    console.log(`Product Name: ${product.name}`);
    console.log(`Product Price: ${product.price}`);
    console.log(`Product Category Name: ${product.category.name}`);
    console.log(`Total Price after discount: ${getProductinfromation(product)}`);
}
