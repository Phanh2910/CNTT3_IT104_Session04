type Product = {

     id: string;

     name: string;

     price: number;

     category: {

       id: string;

       name: string;

  };

     discount?: number; // optional

};
function getProductinfromation(product: Product): number {
    let totalPrice = product.price;
    if (product.discount) {
        totalPrice -= product.discount;
    }   
    return totalPrice;

}
function displayProductInfo(product: Product): void {
    console.log(`Product ID: ${product.id}`);
    console.log(`Product Name: ${product.name}`);
    console.log(`Product Price: ${product.price}`);
    console.log(`Product Category Name: ${product.category.name}`);   
    console.log(`Total Price after discount: ${getProductinfromation(product)}`);
}

