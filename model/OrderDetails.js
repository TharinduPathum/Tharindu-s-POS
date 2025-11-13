// model/OrderDetails.js
export class OrderDetails {
    constructor(itemCode, qty, price, total) {
        this.itemCode = itemCode;
        this.qty = qty;
        this.price = price;
        this.total = total;
    }
}
