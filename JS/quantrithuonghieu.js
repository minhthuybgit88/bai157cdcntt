let products = JSON.parse(localStorage.getItem("products")) || [];

function render() {
    const list = document.getElementById("list");
    list.innerHTML = "";
    products.forEach((p, i) => {
        list.innerHTML += `
            <li>
                ${p.name} - ${p.price}
                <button onclick="del(${i})">Xoá</button>
            </li>
        `;
    });
}

function addProduct() {
    products.push({
        name: document.getElementById("name").value,
        price: Number(document.getElementById("price").value)
    });
    localStorage.setItem("products", JSON.stringify(products));
    render();
}

function del(i) {
    products.splice(i, 1);
    localStorage.setItem("products", JSON.stringify(products));
    render();
}

render();
