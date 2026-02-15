const foods = [

{
name:"Burger",
price:120,
image:"images/burger.jpg"
},

{
name:"Pizza",
price:250,
image:"images/pizza.jpg"
},

{
name:"Biryani",
price:180,
image:"images/biryani.jpg"
},
<script src="script.js"></script>

{
name:"Dosa",
price:80,
image:"images/dosa.jpg"
},

{
name:"Paneer",
price:200,
image:"images/paneer.jpg"
},

{
name:"Fried Rice",
price:150,
image:"images/rice.jpg"
}

];

let cart = [];

function loadFoods(){

let list = document.getElementById("foodList");

list.innerHTML = "";

foods.forEach((food,index)=>{

list.innerHTML += `

<div class="card">

<img src="${food.image}">

<h3>${food.name}</h3>

<p>&#8377;${food.price}</p>

<button onclick="addToCart(${index})">
Add to Cart
</button>

</div>

`;

});

}

function addToCart(index){

cart.push(foods[index]);

updateCart();

}

function updateCart(){

let cartDiv = document.getElementById("cartItems");

let total = 0;

cartDiv.innerHTML = "";

cart.forEach(item=>{

cartDiv.innerHTML += `
<p>${item.name} - &#8377;${item.price}</p>
`;

total += item.price;

});

document.getElementById("total").innerText = total;

}

function placeOrder(){

if(cart.length == 0){

alert("Cart is empty");

return;

}

alert("Order placed successfully!");

cart = [];

updateCart();

}

function searchFood(){

let value = document.getElementById("search").value.toLowerCase();

let list = document.getElementById("foodList");

list.innerHTML = "";

foods.forEach((food,index)=>{

if(food.name.toLowerCase().includes(value)){

list.innerHTML += `

<div class="card">

<img src="${food.image}">

<h3>${food.name}</h3>

<p>&#8377;${food.price}</p>

<button onclick="addToCart(${index})">
Add to Cart
</button>

</div>

`;

}

});

}

loadFoods();
