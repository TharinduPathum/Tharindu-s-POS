// controller/OrderController.js
import { customers, items, orders } from "../db/DB.js";
import { Order } from "../model/Order.js";
import { OrderDetails } from "../model/OrderDetails.js";

$(document).ready(function () {
  const orderPage = $('#order-page');

  
  orderPage.html(`
    <div class="container mt-4">
      <h2>Place Order</h2>

      <!-- Order Info -->
      <form id="orderForm" class="mb-4">
        <div class="row g-2">
          <div class="col-md-3">
            <input type="text" id="order-id" class="form-control" placeholder="Order ID" readonly>
          </div>
          <div class="col-md-3">
            <input type="date" id="order-date" class="form-control">
          </div>
        </div>

        <!-- Customer Section -->
        <h5 class="mt-4">Customer</h5>
        <div class="row g-2">
          <div class="col-md-3">
            <input type="text" id="order-customer-id" class="form-control" placeholder="Search by ID">
          </div>
          <div class="col-md-3">
            <input type="text" id="order-customer-name" class="form-control" placeholder="Name" readonly>
          </div>
          <div class="col-md-3">
            <input type="text" id="order-customer-contact" class="form-control" placeholder="Contact" readonly>
          </div>
          <div class="col-md-3">
            <input type="text" id="order-customer-address" class="form-control" placeholder="Address" readonly>
          </div>
        </div>

        <!-- Item Section -->
        <h5 class="mt-4">Items</h5>
        <div class="row g-2">
          <div class="col-md-3">
            <input type="text" id="order-item-name" class="form-control" placeholder="Search Item by Name">
          </div>
          <div class="col-md-2">
            <input type="text" id="order-item-code" class="form-control" placeholder="Code" readonly>
          </div>
          <div class="col-md-2">
            <input type="number" id="order-item-price" class="form-control" placeholder="Price" readonly>
          </div>
          <div class="col-md-2">
            <input type="number" id="order-item-stock" class="form-control" placeholder="In Stock" readonly>
          </div>
          <div class="col-md-2">
            <input type="number" id="order-item-qty" class="form-control" placeholder="Qty to Add">
          </div>
          <div class="col-md-1 text-end">
            <button type="button" id="btn-add-to-cart" class="btn btn-primary w-100">+</button>
          </div>
        </div>
      </form>

      <!-- Cart Table -->
      <table class="table table-bordered mt-3">
        <thead class="table-light">
          <tr><th>Code</th><th>Name</th><th>Qty</th><th>Price</th><th>Total</th></tr>
        </thead>
        <tbody id="tbl-order-details"></tbody>
      </table>

      <div class="text-end mt-3">
        <h5>Total: Rs. <span id="order-total">0.00</span></h5>
        <button type="button" id="btn-place-order" class="btn btn-success mt-2">Place Order</button>
      </div>

      <hr class="mt-5">
      <h5>Search Order</h5>
      <div class="row g-2">
        <div class="col-md-4">
          <input type="text" id="search-order-id" class="form-control" placeholder="Enter Order ID">
        </div>
        <div class="col-md-2">
          <button type="button" id="btn-search-order" class="btn btn-info w-100">Search</button>
        </div>
      </div>
      <table class="table table-bordered mt-3">
        <thead class="table-light">
          <tr><th>Code</th><th>Name</th><th>Qty</th><th>Price</th><th>Total</th></tr>
        </thead>
        <tbody id="tbl-searched-order"></tbody>
      </table>
    </div>
  `);


  const orderDetails = [];
  let orderId = "O" + String(orders.length + 1).padStart(3, "0");
  $('#order-id').val(orderId);
  $('#order-date').val(new Date().toISOString().split('T')[0]);

 
  $('#order-customer-id').on('input', function () {
    const id = $(this).val().trim();
    const customer = customers.find(c => c.id.toLowerCase() === id.toLowerCase());
    if (customer) {
      $('#order-customer-name').val(customer.name);
      $('#order-customer-contact').val(customer.contact);
      $('#order-customer-address').val(customer.address);
    } else {
      $('#order-customer-name, #order-customer-contact, #order-customer-address').val('');
    }
  });


  $('#order-item-name').on('input', function () {
    const name = $(this).val().trim().toLowerCase();
    const item = items.find(i => i.name.toLowerCase() === name);

    if (item) {
      $('#order-item-code').val(item.code);
      $('#order-item-price').val(item.price);
      $('#order-item-stock').val(item.qty);
    } else {
      $('#order-item-code, #order-item-price, #order-item-stock').val('');
    }
  });


  $('#btn-add-to-cart').on('click', function () {
    const code = $('#order-item-code').val();
    const name = $('#order-item-name').val();
    const price = parseFloat($('#order-item-price').val());
    const stock = parseInt($('#order-item-stock').val());
    const qty = parseInt($('#order-item-qty').val());

    if (!code || isNaN(qty) || qty <= 0) return alert('Enter valid quantity!');
    if (qty > stock) return alert('Not enough stock!');

    const total = price * qty;

    const existing = orderDetails.find(i => i.itemCode === code);
    if (existing) {
      existing.qty += qty;
      existing.total = existing.qty * existing.price;
    } else {
      orderDetails.push(new OrderDetails(code, qty, price, total, name));
    }

    renderCart();
  });


  function renderCart() {
    let total = 0;
    $('#tbl-order-details').html('');
    orderDetails.forEach(i => {
      $('#tbl-order-details').append(`
        <tr>
          <td>${i.itemCode}</td>
          <td>${i.name}</td>
          <td>${i.qty}</td>
          <td>${i.price}</td>
          <td>${i.total}</td>
        </tr>
      `);
      total += i.total;
    });
    $('#order-total').text(total.toFixed(2));
  }


  $('#btn-place-order').on('click', function () {
    const customerId = $('#order-customer-id').val();
    if (!customerId) return alert('Select a valid customer!');
    if (orderDetails.length === 0) return alert('Add at least one item!');

    const newOrder = new Order(orderId, customerId, new Date().toLocaleDateString(), [...orderDetails]);
    orders.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(orders));


    alert('Order placed successfully!');
    orderDetails.length = 0;
    renderCart();

   
    $('#orderForm')[0].reset();
    orderId = "O" + String(orders.length + 1).padStart(3, "0");
    $('#order-id').val(orderId);
    $('#order-total').text("0.00");
  });

  // ===== Search Orders =====
  $('#btn-search-order').on('click', function () {
    const searchId = $('#search-order-id').val().trim();
    const order = orders.find(o => o.id === searchId);
    if (!order) return alert('Order not found!');

    let rows = "";
    order.orderDetails.forEach(d => {
      rows += `<tr>
        <td>${d.itemCode}</td>
        <td>${d.name ?? ""}</td>
        <td>${d.qty}</td>
        <td>${d.price}</td>
        <td>${d.total}</td>
      </tr>`;
    });
    $('#tbl-searched-order').html(rows);
  });
});
