import "./style.css"
import {home} from "./home.js"
import { about } from "./about.js";
import { menu } from "./menu.js";


let navButtons = document.querySelectorAll('.navButton');
navButtons.forEach((button) => {
    button.addEventListener('click', changePage);
});

let mainContainer = document.getElementById("content");
home(mainContainer);


function changePage(e){
    let page = e.target.id;
    mainContainer.textContent='';


    switch (page) {
        case 'home':
            home(mainContainer);
            break;
        case 'about':
            about(mainContainer);
            break;
        case 'menu':
            menu(mainContainer);
        default:
            break;
    }
}