import "./style.css"
import {home} from "./home.js"
import { about } from "./about.js";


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
            home();
            break;
        case 'about':
            about(mainContainer);
            break;
        case 'menu':
            console.log('menu')
        default:
            break;
    }
}