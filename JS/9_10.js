function changeProductList(type, element){
    let tabs = document.getElementsByClassName("tab-item");
    let boxes = document.getElementsByClassName("product-box");

    for(let i=0;i<tabs.length;i++){
        tabs[i].classList.remove("active");
        boxes[i].style.display="none";
    }

    element.classList.add("active");
    document.getElementById(type).style.display="block";
}
function order(){
    let name = document.getElementById("customerName").value;
    let product = document.getElementById("product").value;
    let quantity = parseInt(document.getElementById("quantity").value);
    let size = document.querySelector('input[name="size"]:checked');
    let priceInput = document.querySelector('input[name="price"]:checked');

    if(name=="" || product=="" || isNaN(quantity) || !size || !priceInput){
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    let price = parseInt(priceInput.value);

    // Phụ thu size
    if(size.value === "L"){
        price += 5000;
    }

    let total = price * quantity;

    document.getElementById("result").innerHTML =
        "<b>ĐƠN HÀNG THÀNH CÔNG</b><br>" +
        "Khách hàng: " + name + "<br>" +
        "Sản phẩm: " + product + "<br>" +
        "Giá: " + priceInput.value.toLocaleString() + " VNĐ<br>" +
        "Size: " + size.value + "<br>" +
        "Số lượng: " + quantity + "<br>" +
        "<span class='total'>Tổng tiền: " + total.toLocaleString() + " VNĐ</span>";
}

function addTodo(){
    let input = document.getElementById("todoInput");
    let text = input.value.trim();

    if(text === ""){
        alert("Vui lòng nhập công việc!");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = `
        <span>${text}</span>
        <button onclick="this.parentElement.remove()">Xóa</button>
    `;

    document.getElementById("todoList").appendChild(li);
    input.value = "";
}