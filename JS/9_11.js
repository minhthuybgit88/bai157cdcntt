function changeProductList(id,el){
    document.querySelectorAll(".product-box").forEach(b=>b.style.display="none");
    document.getElementById(id).style.display="block";
    document.querySelectorAll(".tab-item").forEach(t=>t.classList.remove("active"));
    el.classList.add("active");
}
function searchProduct() {
    const keyword = document.getElementById("searchInput").value.toLowerCase();
    const products = document.querySelectorAll(".product-list li");

    products.forEach(item => {
        const img = item.querySelector("img");
        const altText = img.alt ? img.alt.toLowerCase() : "";

        if (altText.includes(keyword) || keyword === "") {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}

function order(){
    let name=customerName.value;
    let product=document.getElementById("product").value;
    let qty=quantity.value;
    let price=document.querySelector("input[name=price]:checked");
    let size=document.querySelector("input[name=size]:checked");

    if(!name||!product||!qty||!price||!size){
        alert("Nhập đủ thông tin!");
        return;
    }

    let total=price.value*qty + (size.value==="L"?5000:0);
    result.innerHTML=`<b>${name}</b> đặt ${qty} ${product}<br>Tổng tiền: ${total.toLocaleString()}đ`;
}

function addTodo(){
    let text=todoInput.value;
    if(!text)return;
    let li=document.createElement("li");
    li.innerHTML=`${text}<button onclick="this.parentElement.remove()">X</button>`;
    todoList.appendChild(li);
    todoInput.value="";
}

function searchProduct(){
    let key=searchInput.value.toLowerCase();
    document.querySelectorAll(".product-list img").forEach(img=>{
        img.parentElement.style.display=img.src.toLowerCase().includes(key)?"block":"none";
    });
}
