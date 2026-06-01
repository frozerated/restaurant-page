import "./style.css"
import {home} from "./home.js"

home();

let navButtons = document.querySelectorAll('.navButton');
navButtons.forEach((button) => {
    button.addEventListener('click', changePage);
});




function changePage(e){
    let page = e.target.id;

    switch (page) {
        case 'home':
            console.log('home');
            break;
        case 'about':
            console.log('about');
            break;
        case 'menu':
            console.log('menu')
        default:
            break;
    }
}