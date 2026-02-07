function newPrice(currentPrice, discount) {

    if (typeof currentPrice !== 'number' || typeof discount !== 'number') {
        return "Invalid";
    }
    if (discount < 0 || discount > 100) {
        return "Invalid";
    }
    let discountAmount = (currentPrice * discount) / 100;

    let finalPrice = currentPrice - discountAmount;
    
    return finalPrice.toFixed(3);
}


console.log(newPrice(1500, 20));
console.log(newPrice("1000", 10));
console.log(newPrice(2000, 15));