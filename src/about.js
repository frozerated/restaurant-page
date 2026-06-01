export const about = (mainContainer) =>{

    mainContainer.classList = "main-container"
    let header = document.createElement('h1');
    header.textContent = "About";
    mainContainer.appendChild(header);

    let products = document.createElement('div');
    products.className = "products";
    mainContainer.appendChild(products);
    
    let item1 = document.createElement('img');
    item1.classList = "item";
    products.appendChild(item1);



}