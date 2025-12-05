
let element = document.getElementById('root');


async function fetchAPI(){

    const URL = "https://fakestoreapi.com/products";
    const data = await fetch(URL);
    const response = await data.json();

    
   element.innerHTML =  response.map((item)=>{

    console.log(item);
    
     
        return `<div class="card">
                    <div class="image">
                      <img src="${item.image}" />
                    </div>
          
                    <h2 class="pro-title">${item.title}</h2>
                    <p class="pro-desc">
                        ${item.description}
                    </p>
                    <div class="price-sec">
                      <div class="pro-price">
                        <p> $${item.price}</p>
                        <p>$300</p>
                      </div>
                      <div class="pro-rating">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-regular fa-star"></i>
                      </div>
                    </div>
                  </div>`
        
    }).join("")


}


fetchAPI();