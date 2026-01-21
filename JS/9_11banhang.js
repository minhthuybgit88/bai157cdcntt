/* =========================
   ĐĂNG KÝ NHẬN THÔNG TIN
========================= */

const subscribeBtn = document.getElementById("subscribeBtn");
const subscribeEmail = document.getElementById("subscribeEmail");

subscribeBtn.addEventListener("click", () => {
    const email = subscribeEmail.value.trim();

    // Kiểm tra rỗng
    if (email === "") {
        alert("⚠️ Vui lòng nhập email!");
        return;
    }

    // Kiểm tra định dạng email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("❌ Email không đúng định dạng!");
        return;
    }

    // Thành công
    alert("✅ Đăng ký nhận tin thành công!\nEmail: " + email);

    // Reset input
    subscribeEmail.value = "";
});
