// ================= LOAD CART =================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");
const cartCount = document.getElementById("cartCount");


// ================= RENDER =================

function renderCart(){

  cartItems.innerHTML="";

  let total = 0;

  cart.forEach((item,index)=>{

    total += Number(item.price);

    const div = document.createElement("div");
    div.className="cart-item";

    div.innerHTML=`

      <h4>${item.name}</h4>
      <span>${item.price} сом</span>

      <button class="remove-btn" onclick="removeItem(${index})">
        Удалить
      </button>

    `;

    cartItems.appendChild(div);

  });

  totalPrice.innerText = total;
  cartCount.innerText = cart.length;

  localStorage.setItem("cart",JSON.stringify(cart));

}

renderCart();


// ================= REMOVE =================

function removeItem(i){

  cart.splice(i,1);

  renderCart();

}


// ================= CLEAR =================

document.getElementById("clearCart")
.addEventListener("click",()=>{

  if(confirm("Очистить корзину?")){

    cart=[];
    renderCart();

  }

});


// ================= ORDER =================

document.getElementById("orderForm")
.addEventListener("submit",(e)=>{

  e.preventDefault();

  if(cart.length===0){

    alert("Корзина пуста!");
    return;

  }

  alert("Ваш заказ принят (демо) ✅");

  cart=[];
  renderCart();

  localStorage.removeItem("cart");

  e.target.reset();

});