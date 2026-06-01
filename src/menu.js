export const menu = (mainContainer) =>{
    mainContainer.classList = "main-container menu";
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
            category: 'signatureMeals',
            items: signatureMeals
        },
        {
            category:'soupMeals',
            items:soupMeals,
        },
        {
            category: 'dessertBeverages',
            items:dessertBeverages,
        },
    ];

}


//Loop through each category of food
//append on their own div (div id is their category)
//