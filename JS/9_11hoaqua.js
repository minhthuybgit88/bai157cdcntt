let index = 0;
const newsList = document.getElementById("newsList");

function next() {
    index++;
    if (index > 2) index = 0;
    newsList.style.transform = `translateX(-${index * 600}px)`;
}

function prev() {
    index--;
    if (index < 0) index = 2;
    newsList.style.transform = `translateX(-${index * 600}px)`;
}
