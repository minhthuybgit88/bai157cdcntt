function changeProductList(type, element){
    // Reset tab
    let tabs = document.getElementsByClassName('tab-item');
    for(let i=0;i<tabs.length;i++){
        tabs[i].classList.remove('active');
    }
    element.classList.add('active');

    // Ẩn tất cả danh sách
    document.getElementById('trend').style.display = 'none';
    document.getElementById('new').style.display = 'none';
    document.getElementById('best-sell').style.display = 'none';

    // Hiện danh sách được chọn
    document.getElementById(type).style.display = 'block';
}
