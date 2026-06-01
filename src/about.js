export const about = (mainContainer) =>{

    mainContainer.classList = "main-container about"
    let header = document.createElement('h1');
    header.textContent = "A Taste Worth Remembering";
    mainContainer.appendChild(header);

    let desc = document.createElement('p');
    desc.textContent = "At Lutong Pighati, we believe that "+
    "great food carries more than flavor. it carries memories."+
    " Our dishes are carefully prepared using traditional Filipino"+
    "recipes, fresh ingredients, and the warmth of home-cooked meals."
    mainContainer.appendChild(desc)

    let subHeader = document.createElement('h2');
    subHeader.textContent="Crafted with Tradition, Served with Heart";
    mainContainer.appendChild(subHeader)

    let products = document.createElement('div');
    products.className = "products";
    mainContainer.appendChild(products);
    
    let item1 = document.createElement('img');
    item1.classList = "item";
    products.appendChild(item1);

    let item2 = document.createElement('img');
    item2.classList = "item";
    products.appendChild(item2);

    let item3 = document.createElement('img');
    item3.classList = "item";
    products.appendChild(item3);

    const productsDesc = document.createElement('p');
    productsDesc.textContent = "We believe that great food "+
    "carries more than flavor. it carries memories. Our dishes are carefully prepared "+
    "using traditional Filipino recipes, fresh ingredients, and the warmth of home-cooked meals."
    mainContainer.appendChild(productsDesc)

    let tagline = document.createElement('p');
    tagline.textContent = "Serving comfort, one unforgettable plate at a time.";
    tagline.className = "tagline" ;
    tagline.style.backgroundColor = 'transparent';
    mainContainer.appendChild(tagline);




}