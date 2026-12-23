var swiper = new Swiper(".mySwiper", {
    direction: "horizontal",
    loop: true,

    navigation: {
        nextEl: "#next",
        prevEl: "#prev",
    },

    slidesPerView: 1,
    spaceBetween: 20,
});

const cartIcon = document.querySelector(".cart-icon");
const cartTab = document.querySelector(".cart-tab");
const closeBtn = document.querySelector(".close-btn");
const cardList = document.querySelector(".card-list");
const cartList = document.querySelector(".cart-list");
const cartTotal = document.querySelector('.cart-total');
const cartValue = document.querySelector('.cart-value');
const hamBurger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const Bars = document.querySelector('.fa bars');

cartIcon.addEventListener('click', () => {
    cartTab.classList.add("cart-tab-active")
})

closeBtn.addEventListener('click', () => {
    cartTab.classList.remove("cart-tab-active")
})

hamBurger.addEventListener('click', ()=>mobileMenu.classList.toggle('mobile-menu-active'));
hamBurger.addEventListener('click', ()=>Bars.classList.toggle('fa-xmark'));

let productList = [];
let cartProduct = [];

const updateTotals = ()=>{
    let totalPrice = 0;
    let totalQuantity = 0;
    document.querySelectorAll('.item').forEach(item => {
        const quantity = parseInt(item.querySelector('.quantity-value').textContent);
        const price = parseFloat(item.querySelector('.item-total').textContent.replace('$',''));
        totalPrice += price;
        totalQuantity +=quantity;
    })

    cartTotal.textContent = `${totalPrice.toFixed(2)}`
    cartValue.textContent = totalQuantity
}

const showCards = () => {
    productList.forEach(product => {
        const orederCard = document.createElement('div');
        orederCard.classList.add('order-card');
        orederCard.innerHTML = `
        <div class="card-image">
            <img src="${product.image}">
        </div>
        <h4>${product.name}</h4>
        <h4 class="price">${product.price}</h4>
        <a href="#" class="btn card-btn">Add to Cart</a>
        `;
        cardList.appendChild(orederCard)

        const cardBtn = orederCard.querySelector(".card-btn")
        cardBtn.addEventListener('click', (evt) => {
            evt.preventDefault();
            addToCart(product);
        })
    })

}

const addToCart = (product) => {

    const existingItem = cartProduct.find(item=>item.id=== product.id);
    if(existingItem){
        alert("Item already in your cart!")
        return;
    }

    cartProduct.push(product);
    let quantity = 1;
    let price = parseFloat(product.price.replace('$',''))

    const cartItem = document.createElement('div')
    cartItem.classList.add('item')

    cartItem.innerHTML = `
    <div class="item-image">
         <img src="${product.image}" alt="burger">
    </div>
    <div class="detail">
        <h4>${product.name}</h4>
         <h4 class="item-total">${product.price}</h4>
     </div>
    <div class="flex">
        <a href="#" class="quantity-btn minus">
            <i class="fa-solid fa-minus"></i>
        </a>
        <h4 class="quantity-value">${quantity}</h4>
        <a href="#" class="quantity-btn plus">
            <i class="fa-solid fa-plus"></i>
        </a>
    </div>
    `;
    cartList.appendChild(cartItem)

    updateTotals();

    const plusBtn = cartItem.querySelector(".plus");
    const quantityValue = cartItem.querySelector('.quantity-value');
    const itemTotal = cartItem.querySelector('.item-total');
    const minusBtn  =  cartItem.querySelector('.minus')

    plusBtn.addEventListener('click',(evt)=>{
        evt.preventDefault();
        quantity++;
        quantityValue.textContent = quantity;
        itemTotal.textContent = `${(price * quantity).toFixed(2)}`;
        updateTotals();
    })

    minusBtn.addEventListener('click',(evt)=>{
        evt.preventDefault();
        if(quantity > 1){
            quantity--;
        quantityValue.textContent = quantity;
        itemTotal.textContent = `${(price * quantity).toFixed(2)}`;
        updateTotals();
        }else{
            cartItem.classList.add('slide-out')
            
            setTimeout(()=>{
                cartItem.remove();
            cartProduct = cartProduct.filter(item=>item.id !== product.id);
            updateTotals();
            },300);
        }
        
    })
}

const initApp = () => {
    fetch('products.json').then
        (response => response.json()).then
        (data => {
            productList = data;
            showCards();
        })
}

initApp();