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

/*function order(){
    let name = document.getElementById("customerName").value;
    let product = document.getElementById("product").value;
    let quantity = document.getElementById("quantity").value;
    let size = document.querySelector('input[name="size"]:checked');

    if(name=="" || product=="" || quantity=="" || !size){
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    document.getElementById("result").innerHTML =
        "✔ Đặt hàng thành công!<br>" +
        "Khách hàng: " + name + "<br>" +
        "Sản phẩm: " + product + "<br>" +
        "Số lượng: " + quantity + "<br>" +
        "Size: " + size.value;
}*/
/*
function order(){
    let name = document.getElementById("customerName").value;
    let product = document.getElementById("product").value;
    let quantity = parseInt(document.getElementById("quantity").value);
    let size = document.querySelector('input[name="size"]:checked');

    if(name=="" || product=="" || isNaN(quantity) || !size){
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    // Giá sản phẩm
    let price = 0;
    switch(product){
        case "Trà sữa truyền thống": price = 30000; break;
        case "Trà sữa matcha": price = 35000; break;
        case "Cà phê sữa": price = 25000; break;
        case "Trà chanh": price = 20000; break;
    }

    // Phụ thu size
    if(size.value === "L"){
        price += 5000;
    }

    let total = price * quantity;

    document.getElementById("result").innerHTML =
        "<b>ĐƠN HÀNG THÀNH CÔNG</b><br>" +
        "Khách hàng: " + name + "<br>" +
        "Sản phẩm: " + product + "<br>" +
        "Size: " + size.value + "<br>" +
        "Số lượng: " + quantity + "<br>" +
        "<span class='total'>Tổng tiền: " + total.toLocaleString() + " VNĐ</span>";
}*/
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


