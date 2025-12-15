const productsDiv = document.getElementById("products")
const cartCount = document.getElementById("cartCount")
const wishCount = document.getElementById("wishCount")

let products = [
 {id:1,name:"iPhone 14",price:69999,img:"https://m.media-amazon.com/images/I/61bK6PMOC3L._SL1500_.jpg"},
 {id:2,name:"Samsung Galaxy S23",price:65999,img:"https://m.media-amazon.com/images/I/61VfL-aiToL._SL1500_.jpg"},
 {id:3,name:"OnePlus 11R",price:39999,img:"https://m.media-amazon.com/images/I/61amb0CfMGL._SL1500_.jpg"},
 {id:4,name:"HP Pavilion Laptop",price:55999,img:"https://m.media-amazon.com/images/I/71TPda7cwUL._SL1500_.jpg"},
 {id:5,name:"Dell Inspiron Laptop",price:58999,img:"https://m.media-amazon.com/images/I/71jG+e7roXL._SL1500_.jpg"},
 {
  id:6,
  name:"Logitech Wireless Mouse",
  price:799,
  img:"https://resource.logitech.com/w_800,c_limit,q_auto,f_auto,dpr_1.0/content/dam/logitech/en/products/mice/m185/gallery/m185-gallery-1.png"
 },
 {
  id:7,
  name:"Boat Bluetooth Headphones",
  price:1999,
  img:"https://m.media-amazon.com/images/I/61CGHv6kmWL._SL1500_.jpg"
 }
]

let cart = []
let wishlist = []

function render(){
 productsDiv.innerHTML = products.map(p=>`
 <div class="col-md-3 mb-4">
  <div class="card h-100">
   <img src="${p.img}">
   <div class="card-body">
    <h6>${p.name}</h6>
    <p class="price">₹${p.price}</p>
    <button class="btn btn-primary w-100 mb-1" onclick="addCart(${p.id})">
     Add to Cart
    </button>
    <button class="btn btn-outline-danger w-100" onclick="addWish(${p.id})">
     Wishlist ❤️
    </button>
   </div>
  </div>
 </div>
 `).join("")
}

function addCart(id){
 let item = cart.find(i=>i.id===id)
 if(item) item.qty++
 else cart.push({...products.find(p=>p.id===id), qty:1})
 updateCounts()
}

function removeCart(id){
 cart = cart.filter(i=>i.id!==id)
 openCart()
 updateCounts()
}

function addWish(id){
 if(!wishlist.find(i=>i.id===id))
 wishlist.push(products.find(p=>p.id===id))
 updateCounts()
}

function removeWish(id){
 wishlist = wishlist.filter(i=>i.id!==id)
 openWishlist()
 updateCounts()
}

function openCart(){
 let total = 0
 document.getElementById("cartItems").innerHTML = cart.map(i=>{
  total += i.price*i.qty
  return `
   <div class="cart-item">
    <span>${i.name} (x${i.qty})</span>
    <button class="btn btn-sm btn-danger" onclick="removeCart(${i.id})">Remove</button>
   </div>
  `
 }).join("")
 document.getElementById("total").innerText = total
 new bootstrap.Modal(document.getElementById("cartModal")).show()
}

function openWishlist(){
 document.getElementById("wishItems").innerHTML = wishlist.map(i=>`
  <div class="wish-item">
   <span>${i.name}</span>
   <button class="btn btn-sm btn-danger" onclick="removeWish(${i.id})">Remove</button>
  </div>
 `).join("")
 new bootstrap.Modal(document.getElementById("wishModal")).show()
}

function updateCounts(){
 cartCount.innerText = cart.reduce((a,b)=>a+b.qty,0)
 wishCount.innerText = wishlist.length
}

function logout(){
 localStorage.removeItem("login")
 location.href="login.html"
}

document.getElementById("search").onkeyup = e =>
 render(products.filter(p=>p.name.toLowerCase().includes(e.target.value.toLowerCase())))

render()
