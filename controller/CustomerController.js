
import { customers } from "../db/DB.js";
import { Customer } from "../model/Customer.js";

$(document).ready(function () {
    const customerPage = $('#customer-page');

    
    customerPage.html(`
        <div class="container mt-4">
            <h2>Customer Management</h2>
            <form id="customerForm" class="mb-3">
                <input type="text" id="cust-id" class="form-control mb-2" placeholder="Customer ID" required>
                <input type="text" id="cust-name" class="form-control mb-2" placeholder="Customer Name" required>
                <input type="text" id="cust-address" class="form-control mb-2" placeholder="Address" required>
                <input type="text" id="cust-contact" class="form-control mb-2" placeholder="Contact" required>

                <div class="btn-group mt-2">
                    <button type="submit" class="btn btn-success me-2">Save</button>
                    <button type="button" id="btn-update" class="btn btn-warning me-2">Update</button>
                    <button type="button" id="btn-delete" class="btn btn-danger">Delete</button>
                </div>
            </form>

            <table class="table table-bordered table-hover">
                <thead>
                    <tr><th>ID</th><th>Name</th><th>Address</th><th>Contact</th></tr>
                </thead>
                <tbody id="tbl-customers"></tbody>
            </table>
        </div>
    `);

    
    function loadCustomers() {
        $('#tbl-customers').html('');
        customers.forEach(c => {
            $('#tbl-customers').append(`
                <tr data-id="${c.id}">
                    <td>${c.id}</td>
                    <td>${c.name}</td>
                    <td>${c.address}</td>
                    <td>${c.contact}</td>
                </tr>
            `);
        });
    }

    loadCustomers();

    
    $('#customerForm').on('submit', function (e) {
        e.preventDefault();

        const id = $('#cust-id').val();
        const name = $('#cust-name').val();
        const address = $('#cust-address').val();
        const contact = $('#cust-contact').val();

        const exists = customers.find(c => c.id === id);
        if (exists) {
            alert("Customer ID already exists!");
            return;
        }

        const newCustomer = new Customer(id, name, address, contact);
        customers.push(newCustomer);
        loadCustomers();
        this.reset();
    });

   
    $('#btn-delete').on('click', function () {
        const id = $('#cust-id').val();
        const index = customers.findIndex(c => c.id === id);
        if (index !== -1) {
            customers.splice(index, 1);
            loadCustomers();
            $('#customerForm')[0].reset();
        } else {
            alert('Customer not found!');
        }
    });


    $(document).on('click', '#tbl-customers tr', function () {
        const id = $(this).data('id');
        const customer = customers.find(c => c.id === id);
        if (customer) {
            $('#cust-id').val(customer.id);
            $('#cust-name').val(customer.name);
            $('#cust-address').val(customer.address);
            $('#cust-contact').val(customer.contact);
        }
    });

   
    $('#btn-update').on('click', function () {
        const id = $('#cust-id').val();
        const customer = customers.find(c => c.id === id);
        if (customer) {
            customer.name = $('#cust-name').val();
            customer.address = $('#cust-address').val();
            customer.contact = $('#cust-contact').val();
            loadCustomers();
            alert('Customer updated successfully!');
        } else {
            alert('Customer not found!');
        }
    });
});
