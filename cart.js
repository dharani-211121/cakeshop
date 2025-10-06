let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartIcon = document.getElementById('cartIcon');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const plusButtons = document.querySelectorAll('.plus');
const minusButtons = document.querySelectorAll('.minus');

// Toggle cart sidebar
cartIcon.addEventListener('click', ()=>cartSidebar.classList.add('active'));
closeCart.addEventListener('click', ()=>cartSidebar.classList.remove('active'));

// Quantity buttons
plusButtons.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const id = btn.dataset.id;
    const input = document.querySelector(`.quantity-input[data-id="${id}"]`);
    input.value = parseInt(input.value)+1;
  });
});

minusButtons.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const id = btn.dataset.id;
    const input = document.querySelector(`.quantity-input[data-id="${id}"]`);
    if(parseInt(input.value)>1) input.value = parseInt(input.value)-1;
  });
});

// Add to cart
addToCartButtons.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const id = btn.dataset.id;
    const name = btn.dataset.name;
    const price = parseInt(btn.dataset.price);
    const img = btn.dataset.img;
    const quantity = parseInt(document.querySelector(`.quantity-input[data-id="${id}"]`).value);

    const existing = cart.find(item=>item.id===id);
    if(existing){
      existing.quantity += quantity;
    } else {
      cart.push({id,name,price,img,quantity});
    }

    updateCart();
    btn.innerHTML='<i class="fas fa-check"></i> Added!';
    setTimeout(()=>btn.innerHTML='<i class="fas fa-cart-plus"></i> Add to Cart',2000);
  });
});

// Update cart display
function updateCart(){
  cartCount.textContent = cart.reduce((a,b)=>a+b.quantity,0);

  if(cart.length===0){
    cartItems.innerHTML='<p style="text-align:center;">Your cart is empty</p>';
  } else {
    cartItems.innerHTML='';
    cart.forEach(item=>{
      const div=document.createElement('div');
      div.className='cart-item';
      div.innerHTML=`
        <img src="${item.img}" alt="${item.name}">
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-quantity">
            <button class="cart-quantity-btn minus-cart" data-id="${item.id}">-</button>
            <input type="number" class="cart-quantity-input" value="${item.quantity}" min="1" data-id="${item.id}">
            <button class="cart-quantity-btn plus-cart" data-id="${item.id}">+</button>
          </div>
          <div class="cart-item-price">₹${item.price}</div>
          <button class="remove-item" data-id="${item.id}">Remove</button>
        </div>
      `;
      cartItems.appendChild(div);
    });

    // Quantity and remove buttons inside sidebar
    document.querySelectorAll('.plus-cart').forEach(btn=>{
      btn.addEventListener('click', e=>{
        const id=e.target.dataset.id;
        cart.find(item=>item.id===id).quantity+=1;
        updateCart();
      });
    });
    document.querySelectorAll('.minus-cart').forEach(btn=>{
      btn.addEventListener('click', e=>{
        const id=e.target.dataset.id;
        const item=cart.find(i=>i.id===id);
        if(item.quantity>1) item.quantity-=1;
        updateCart();
      });
    });
    document.querySelectorAll('.cart-quantity-input').forEach(input=>{
      input.addEventListener('change', e=>{
        const id=e.target.dataset.id;
        const newQ=parseInt(e.target.value);
        if(newQ>0) cart.find(i=>i.id===id).quantity=newQ;
        updateCart();
      });
    });
    document.querySelectorAll('.remove-item').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const id=btn.dataset.id;
        cart=cart.filter(i=>i.id!==id);
        updateCart();
      });
    });
  }

  cartTotal.textContent = cart.reduce((sum,item)=>sum+item.price*item.quantity,0);
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Proceed to checkout
function proceedToCheckout(){
  if(cart.length===0){
    alert('Your cart is empty!');
    return;
  }
  // Save cart to localStorage before redirect
  localStorage.setItem('cart', JSON.stringify(cart));
  window.location.href='checkout.html';
}

window.proceedToCheckout = proceedToCheckout;

// Initialize cart sidebar display on page load
updateCart();
