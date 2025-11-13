// model/Order.js
export class Order {
    constructor(orderId, customerId, date, orderDetails = []) {
        this.orderId = orderId;
        this.customerId = customerId;
        this.date = date;
        this.orderDetails = orderDetails;
    }
}
