let orders = {};

function addToOrder(itemName, price) {
    if (orders[itemName]) {
        orders[itemName].quantity++;
    } else {
        orders[itemName] = {
            price: price,
            quantity: 1
        };
    }

    renderOrder();
}

function increaseItem(itemName) {
    orders[itemName].quantity++;
    renderOrder();
}

function decreaseItem(itemName) {
    if (orders[itemName].quantity > 1) {
        orders[itemName].quantity--;
    } else {
        delete orders[itemName];
    }
    renderOrder();
}

function deleteItem(itemName) {
    delete orders[itemName];
    renderOrder();
}

function renderOrder() {
    const orderList = document.getElementById("orderList");
    const totalDisplay = document.getElementById("total");

    orderList.innerHTML = "";
    let total = 0;

    for (let item in orders) {
        const data = orders[item];
        total += data.price * data.quantity;

        const li = document.createElement("li");
        li.classList.add("order-item");

        li.innerHTML = `    
            <span class="item-box">${item} - $${data.price} - x${data.quantity}</span>
            <button class="button" onclick="increaseItem('${item}')">+</button>
            <button class="button" onclick="decreaseItem('${item}')">-</button>
            <button class="button" onclick="deleteItem('${item}')">🗑️</button>
        `;

        orderList.appendChild(li);
    }

    totalDisplay.textContent = total;
}