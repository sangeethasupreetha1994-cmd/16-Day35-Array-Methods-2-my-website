// product data
const products = [
    { name: "shirt", price: 500, quantity: 2},
    { name: "shoes", price: 1200, quantity: 1},
    { name: "cap", price: 300, quantity: 3},
    { name: "watch", price: 2500, quantity: 1},
];

// filter low-price products
const lowpriceproducts = products.filter(product => {
    return product.price < 500;
});
console.log("Low Price Products:",lowpriceproducts); 

// add gst to each product (18%)
const ProductWithGST = products.map(product => {
    const gstprice = product.price + (product.price * 0.18);
    return { ...product,ProductWithGST:  
    gstprice };
}); 

console.log("Product With GST:",ProductWithGST);

// Calculate Total Revenue(Using reduce())
const totalRevenue = ProductWithGST.reduce((total, product) => {
    return total + (product.ProductWithGST * product.quantity);
}, 0);

console.log("Total Revenue:", totalRevenue);

// total gst collected
const totalGST = ProductWithGST.reduce((total, product) => {
    const gstperitem = product.ProductWithGST - product.price;
    return total + (gstperitem * product.quantity);
}, 0);
console.log("Total GST Collected:",totalGST);

// total sales without GST
const totalWithoutGST = totalRevenue - totalGST; 
console.log("Total Sales (Without GST):", totalWithoutGST);

// Display Low Price Products
const lowpricelist = document.getElementById("lowPriceList");
lowpriceproducts.forEach(product => {
    const li = document.createElement("li");
    li.textContent = `${product.name} - ₹${product.price} (Qty: ${product.quantity})`;
    lowPriceList.appendChild(li);
});

// Display Products With GST
const gstList = document.getElementById("gstList");
ProductWithGST.forEach(product => {
    const li = document.createElement("li");
    li.textContent = `${product.name} - original: ₹${product.price}, with GST:₹${product.ProductWithGST} (Qty: ${product.quantity})`;
    gstList.appendChild(li);
});

// Show Totals
document.getElementById("totalRevenue").textContent = totalRevenue;
document.getElementById("totalGST").textContent = totalGST;
document.getElementById("totalWithoutGST").textContent = totalWithoutGST;
document.getElementById("grandTotal").textContent = "₹" + totalRevenue;



