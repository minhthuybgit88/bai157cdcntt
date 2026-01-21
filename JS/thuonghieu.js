/*GIỎ HÀNG + LOCALSTORAGE */
let cart = JSON.parse(localStorage.getItem("cart")) || [];
/* MUA HÀNG */
function buy(name = "Sản phẩm", price = 1000000) {
    const item = cart.find(p => p.name === name);

    if (item) {
        item.qty++;
    } else {
        cart.push({ name, price, qty: 1 });
    }

    saveCart();
    alert(" Đã thêm vào giỏ hàng!");
}

/* LƯU GIỎ*/
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    document.getElementById("cart-count").innerText = cart.length;
    renderCart();
}

/* HIỂN THỊ GIỎ*/
function renderCart() {
    const body = document.getElementById("cart-body");
    const totalEl = document.getElementById("cart-total");
    if (!body) return;

    body.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        const sum = item.price * item.qty;
        total += sum;

        body.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.price.toLocaleString()}</td>
                <td>${item.qty}</td>
                <td>${sum.toLocaleString()}</td>
                <td>
                    <button onclick="removeItem(${index})">❌</button>
                </td>
            </tr>
        `;
    });

    totalEl.innerText = "Tổng: " + total.toLocaleString() + " VNĐ";
}

/*   XOÁ SẢN PHẨM*/
function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
}

/* MỞ / ĐÓNG GIỎ*/
function toggleCart() {
    const modal = document.getElementById("cart-modal");
    modal.style.display = modal.style.display === "block" ? "none" : "block";
}

/* SCROLL */
function scrollToProducts() {
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

/*LOAD LẠI GIỎ KHI MỞ TRANG */
renderCart();
document.getElementById("cart-count").innerText = cart.length;

emailjs.init("PUBLIC_KEY_CỦA_BẠN");

function sendEmail() {
    if (cart.length === 0) {
        alert("⚠️ Giỏ hàng trống!");
        return;
    }

    emailjs.send("SERVICE_ID", "TEMPLATE_ID", {
        message: JSON.stringify(cart),
    }).then(() => {
        alert("📧 Đã gửi email đơn hàng!");
        cart = [];
        saveCart();
        toggleCart();
    });
}
