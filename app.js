let button = document.querySelector('nav button')
let sidebar = document.querySelector('.sidebar')

function openSidebar(){
    sidebar.classList.add('open');
}

button.addEventListener("click", openSidebar);




let closeBtn = document.querySelector('.sidebar .sidebarHeader button')

function closeSidebar(event){
    if(event.type === "click" || event.key === "Escape"){
        sidebar.classList.remove('open')
    }
}


closeBtn.addEventListener("click", closeSidebar);


window.addEventListener("keyup", closeSidebar);

let popup = document.querySelector('.popup');

let popupClose = document.querySelector('.popupClose');
let popupBtn = document.querySelector('.popupBtn');


window.addEventListener('load', function () {
    popup.classList.add('open');
});


function closePopup() {
    popup.classList.remove('open');
}

popupClose.addEventListener('click', closePopup);

popupBtn.addEventListener('click', closePopup);


window.addEventListener('keyup', function (event) {
    if (event.key == 'Escape') {
        closePopup();
    }
});