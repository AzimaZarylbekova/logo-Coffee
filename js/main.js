// ================= DARK MODE =================

const darkBtn = document.getElementById("darkBtn");

if(darkBtn){

  darkBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

  });

}


// ================= CART =================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartCount = document.getElementById("cartCount");

function updateCart(){

  localStorage.setItem("cart",JSON.stringify(cart));

  if(cartCount){
    cartCount.innerText = cart.length;
  }

}

updateCart();


// ================= ADD TO CART =================

const buttons = document.querySelectorAll(".add-btn");

buttons.forEach(btn=>{

  btn.addEventListener("click",()=>{

    const name = btn.dataset.name;
    const price = btn.dataset.price;

    const product = {
      name:name,
      price:price
    };

    cart.push(product);

    updateCart();

    btn.innerText="Добавлено ✓";

    setTimeout(()=>{
      btn.innerText="В корзину";
    },1000);

  });

  // CATEGORY FILTER
const categoryBtns = document.querySelectorAll('.category-btn');
const productCards = document.querySelectorAll('.product-card');

categoryBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    categoryBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    productCards.forEach(card => {
      if (filter === 'all') {
        card.style.display = 'block';
      } else {
        card.style.display = card.classList.contains(filter) ? 'block' : 'none';
      }
    });
  });
});

});