/*function changeDrink(name, price, img) {
    document.getElementById("product-name").innerText = name;
    document.getElementById("price").innerText = price.toLocaleString();
    document.getElementById("img-main").src = "../IMAGE/" + img;
}
*/
// Đổi sản phẩm (đã có)
function changeDrink(name, price, img) {
    document.getElementById("product-name").innerText = name;
    document.getElementById("price").innerText = price.toLocaleString();
    document.getElementById("img-main").src = "../IMAGE/" + img;
}

// ================== ĐẶT HÀNG ==================
document.addEventListener("DOMContentLoaded", function () {
    const orderBtn = document.querySelector(".info button");

    orderBtn.addEventListener("click", function () {
        // Lấy tên sản phẩm
        const name = document.getElementById("product-name").innerText;

        // Lấy giá (bỏ dấu chấm)
        const priceText = document.getElementById("price").innerText.replace(/\./g, "");
        const price = parseInt(priceText);

        // Lấy số lượng
        const quantity = parseInt(document.querySelector(".info input").value);

        // Kiểm tra số lượng
        if (quantity <= 0 || isNaN(quantity)) {
            alert("❌ Vui lòng nhập số lượng hợp lệ!");
            return;
        }

        // Tính tổng tiền
        const total = price * quantity;
        // Thông báo đặt hàng
        alert(
            "ĐẶT HÀNG THÀNH CÔNG!\n\n" +
            "Sản phẩm: " + name + "\n" +
            "Giá: " + price.toLocaleString() + " VNĐ\n" +
            "Số lượng: " + quantity + "\n" +
            "Tổng tiền: " + total.toLocaleString() + " VNĐ"
        );
    });
});
