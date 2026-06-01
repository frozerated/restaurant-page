export const menu = (mainContainer) =>{
    mainContainer.classList = "main-container menu";
    const header = document.createElement('h1');
    header.textContent = 'Menu';
    const subText = document.createElement('p');
    subText.textContent = 'Hover to view product description';

    mainContainer.appendChild(header)
    mainContainer.appendChild(subText)
    
    const signatureMeals = [
        {
            name: 'Adobong Gunita',
            desc: 'Classic pork adobo simmered to perfection.',
        },{
            name:'Sinigang sa Nakaraan',
            desc:'Tamarind soup with tender pork and vegetables.',
        },
        ,{
            name:'Kare-Kare ng Pag-asa',
            desc:'Rich peanut stew served with bagoong.',
        },
        ,{
            name:'Menudong Balik-Tanaw',
            desc:'Traditional Filipino menudo with hearty flavors.',
        },
    ];

    const soupMeals = [
        {
            name:'Bulalong Pag-uwi',
            desc:'Slow-cooked beef shank soup with rich broth and tender vegetables.',
        },
        {
            name:'Batchoy ng Paglalakbay',
            desc:'Hearty noodle soup topped with pork, liver, and crispy garlic.',
        },
        {
            name:'Tinolang Payapang Umaga',
            desc:'Comforting chicken soup with ginger, papaya, and leafy greens.',
        },
    ];

    const dessertBeverages = [
        {
            name: 'Lecheng Alaala',
            desc: 'Creamy leche flan',
        },
        {
            name: 'Halo-Hlo ng Tag-init',
            desc: 'A refreshing mix of sweet treats topped with shaved ice.',
        },
        {
            name: 'Kapeng Pagninilay',
            desc: 'Freshly brewed coffee with a rich and comforting aroma.',
        },
        {
            name: 'Calamansi ng Panibagong Bukas',
            desc: 'A refreshing citrus drink with the perfect balance of sweet and tangy.',
        },
    ];

    const foods = [
        {
            header: 'Paboritong Alaala (Signature Meals)',
            category: 'signatureMeals',
            items: signatureMeals
        },
        {
            header: 'Yakap ng Sabaw (Soups)',
            category:'soupMeals',
            items:soupMeals,
        },
        {
            header: 'Panghimagas at Inumin ng Damdamin' + 
            '(Dessert and Beverages)',
            category: 'dessertBeverages',
            items:dessertBeverages,
        },
    ];


    foods.forEach((food) =>{
        const categoryDiv = document.createElement('div');
        categoryDiv.classList ='categoryContainer';
        let header = document.createElement('h2');
        header.textContent = `${food.header}`;
        const menuContainer = document.createElement('div');
        menuContainer.classList="menuContainer";
        categoryDiv.appendChild(menuContainer);
        categoryDiv.appendChild(header);
        mainContainer.appendChild(categoryDiv);


        food.items.forEach((item) => {
            const foodContainer = document.createElement('div');
            const foodButton = document.createElement('button');
            foodButton.classList = "food"
            const title = document.createElement('p');
            title.textContent = `${item.name}`;

            foodButton.textContent = `${item.desc}`
            foodContainer.appendChild(foodButton);
            foodContainer.appendChild(title)
            menuContainer.appendChild(foodContainer);
            
        })
        


    });
}
