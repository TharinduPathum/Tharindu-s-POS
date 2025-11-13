// controller/ItemController.js
import { items } from "../db/DB.js";
import { Item } from "../model/Item.js";

$(document).ready(function () {
    const itemPage = $('#item-page');

    itemPage.html(`
        <div class="container mt-4">
            <h2>Item Management</h2>
            <form id="itemForm" class="mb-3">
                <input type="text" id="item-code" class="form-control mb-2" placeholder="Item Code" required>
                <input type="text" id="item-name" class="form-control mb-2" placeholder="Item Name" required>
                <input type="number" id="item-price" class="form-control mb-2" placeholder="Price" required>
                <input type="number" id="item-qty" class="form-control mb-2" placeholder="Quantity" required>

                <div class="btn-group mt-2">
                    <button type="submit" class="btn btn-success me-2">Save</button>
                    <button type="button" id="btn-item-update" class="btn btn-warning me-2">Update</button>
                    <button type="button" id="btn-item-delete" class="btn btn-danger">Delete</button>
                </div>
            </form>

            <table class="table table-bordered table-hover">
                <thead>
                    <tr><th>Code</th><th>Name</th><th>Price</th><th>Qty</th></tr>
                </thead>
                <tbody id="tbl-items"></tbody>
            </table>
        </div>
    `);

    function loadItems() {
        $('#tbl-items').html('');
        items.forEach(i => {
            $('#tbl-items').append(`
                <tr data-code="${i.code}">
                    <td>${i.code}</td>
                    <td>${i.name}</td>
                    <td>${i.price}</td>
                    <td>${i.qty}</td>
                </tr>
            `);
        });
    }

    loadItems();

   
    $('#itemForm').on('submit', function (e) {
        e.preventDefault();

        const code = $('#item-code').val();
        const name = $('#item-name').val();
        const price = $('#item-price').val();
        const qty = $('#item-qty').val();

        const exists = items.find(i => i.code === code);
        if (exists) {
            alert("Item code already exists!");
            return;
        }

        const newItem = new Item(code, name, price, qty);
        items.push(newItem);
        loadItems();
        this.reset();
    });

   
    $(document).on('click', '#tbl-items tr', function () {
        const code = $(this).data('code');
        const item = items.find(i => i.code === code);
        if (item) {
            $('#item-code').val(item.code);
            $('#item-name').val(item.name);
            $('#item-price').val(item.price);
            $('#item-qty').val(item.qty);
        }
    });

   
    $('#btn-item-update').on('click', function () {
        const code = $('#item-code').val();
        const item = items.find(i => i.code === code);
        if (item) {
            item.name = $('#item-name').val();
            item.price = parseFloat($('#item-price').val());
            item.qty = parseInt($('#item-qty').val());
            loadItems();
            alert('Item updated successfully!');
        } else {
            alert('Item not found!');
        }
    });

   
    $('#btn-item-delete').on('click', function () {
        const code = $('#item-code').val();
        const index = items.findIndex(i => i.code === code);
        if (index !== -1) {
            items.splice(index, 1);
            loadItems();
            $('#itemForm')[0].reset();
        } else {
            alert('Item not found!');
        }
    });
});
