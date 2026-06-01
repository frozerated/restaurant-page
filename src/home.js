
export const home = (mainContainer)=>{

    mainContainer.classList = "main-container home"
    let leftSide = document.createElement('div');
    leftSide.className = "left-side"
    mainContainer.append(leftSide);


    let header = document.createElement('h1');
    header.textContent = "Lutong Pighati";
    header.className = "header"
    leftSide.appendChild(header);

    let subText = document.createElement('p');
    subText.textContent = "Unlike some people, our food stays with you";
    subText.className = "subtext";
    leftSide.appendChild(subText);
    
    let location = document.createElement('p');
    location.innerHTML = "Visit us at: <span>#143 Kanto ng Nakaraan </span>"
    location.className = "location"
    leftSide.appendChild(location);

    let actionsDiv = document.createElement('div');
    actionsDiv.className = "actionsDiv";
    leftSide.appendChild(actionsDiv);

    let menuButton = document.createElement('button');
    menuButton.textContent = "View Menu"
    menuButton.className = "menu"
    actionsDiv.appendChild(menuButton);


    let orderButton = document.createElement('button');
    orderButton.textContent = "Order Now"
    orderButton.className = "order"
    actionsDiv.appendChild(orderButton);    


    let rightSide = document.createElement('div');
    rightSide.style.backgroundColor = 'gray';
    // rightSide.style.border = "2px solid black"
    rightSide.className = "right-side"
    mainContainer.appendChild(rightSide);

    let tagline = document.createElement('p');
    tagline.textContent = "Serving comfort, one unforgettable plate at a time.";
    tagline.className = "tagline" ;
    rightSide.appendChild(tagline);

}