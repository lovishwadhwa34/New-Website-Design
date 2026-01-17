let cart = JSON.parse(localStorage.getItem('cart')) || [];

function loadCart() {
    const tbody = document.getElementById('cart-items');
    tbody.innerHTML = '';
    cart.forEach(function(item) {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td data-label="Product"><img src="../Main webpage/${item.imgSrc}" alt="${item.name}" /></td>
            <td data-label="Name">${item.name}</td>
            <td data-label="Price">$${item.price}</td>
            <td data-label="Quantity">
                <input type="number" class="qty-input" value="${item.qty}" min="1" onchange="updateQty(this, '${item.name}')" />
            </td>
            <td data-label="Subtotal">$${item.price * item.qty}</td>
            <td data-label="Remove"><button class="remove-btn" onclick="removeItem(this)">X</button></td>
        `;
        tbody.appendChild(tr);
    });
    updateTotal();
}

function updateTotal() {
    var rows = document.querySelectorAll('#cart-items tr');
    var grandTotal = 0;

    rows.forEach(function(row) {
        var priceText = row.children[2].innerText.replace('$', '');
        var price = parseFloat(priceText);
        var qty = row.querySelector('.qty-input').value;
        var subtotal = price * qty;
        row.children[4].innerText = '$' + subtotal;
        grandTotal += subtotal;
    });


    document.getElementById('grand-total').innerText = 'Total: $' + grandTotal;
}

function updateQty(input, name) {
    var qty = input.value;
    var index = cart.findIndex(function(item) { return item.name === name; });
    if (index > -1) {
        cart[index].qty = parseInt(qty);
        localStorage.setItem('cart', JSON.stringify(cart));
    }
    updateTotal();
}

function removeItem(button) {
    var row = button.closest('tr');
    var name = row.children[1].innerText;
    var index = cart.findIndex(function(item) { return item.name === name; });
    if (index > -1) {
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
    }
    row.remove();
    updateTotal();
}

loadCart();