// Retrieve cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const checkoutItems = document.getElementById("checkoutItems");
const cartTotal = document.getElementById("cartTotal");

// Display cart items and total
function displayCheckoutCart(){
  if(cart.length === 0){
    checkoutItems.innerHTML = "<p style='text-align:center;'>Your cart is empty</p>";
    cartTotal.textContent = 0;
    return;
  }

  checkoutItems.innerHTML = "";
  cart.forEach(item => {
    const div = document.createElement("div");
    div.style.display = "flex";
    div.style.alignItems = "center";
    div.style.marginBottom = "10px";
    div.innerHTML = `
      <img src="${item.img}" width="60" style="margin-right:15px;">
      <div>
        <p style="margin:0;"><strong>${item.name}</strong></p>
        <p style="margin:0;">₹${item.price} × ${item.quantity} = ₹${item.price*item.quantity}</p>
      </div>
    `;
    checkoutItems.appendChild(div);
  });

  const total = cart.reduce((sum,item)=>sum+item.price*item.quantity,0);
  cartTotal.textContent = total;
}

// Call immediately
displayCheckoutCart();

// Handle checkout form
document.getElementById("checkoutForm").addEventListener("submit", function(e){
  e.preventDefault();
  if(cart.length === 0){
    alert("Your cart is empty!");
    return;
  }
  localStorage.removeItem("cart");
  alert("Order placed successfully!");
  window.location.href = "ordersuccess.html";
});

// Toggle QR visibility
function toggleQR(show){
  document.getElementById("qrSection").style.display = show ? "block" : "none";
}

window.toggleQR = toggleQR;
