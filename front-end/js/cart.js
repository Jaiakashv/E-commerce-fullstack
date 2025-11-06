const cartContainer = document.getElementById('cartItems');
let cart = JSON.parse(localStorage.getItem('cart')) || [];


function renderCart(){
    if(cart.lenth ===0){
        cartContainer.innerHTML = '<p>no items in the cart</p>';
        document.getElementById('total').innerText ='';
        return;
    }

    cartContainer.innerHTML= cart.map(item => 
        `<div class="card">
        <img src = ${item.image} alt="${item.name}" />
        <h3>${item.name}</h3>
        <p>Price: $${item.price}</p>
        <button onclick="removeItem('${item.id}')">Remove</button>
        </div>`).join('');
        const total = cart.reduce((sum,i)=> sum + i.price*i.qty,0);
        document.getElementById('total').innerText = `total: ₹${total}`;
}
function removeItem(id){
    cart = cart.filter(i => i.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

document.getElementById('clearCart').onclick = () =>{
    localStorage.removeItem('cart');
    cart = [];
    renderCart();
};
renderCart();

