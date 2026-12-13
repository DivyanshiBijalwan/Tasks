// list of products
// image = photo link (from Unsplash, free to use)
// emoji = shown only if the photo file is missing
var products = [
  { id: 1, name: "Wireless Headphones", price: 1499, image: "https://images.unsplash.com/photo-1528017486352-b49206ec821b?w=600&h=600&fit=crop&auto=format&q=80", emoji: "🎧", tag: "Best Seller" },
  { id: 2, name: "Travel Backpack", price: 999, image: "https://images.unsplash.com/photo-1681334921874-5bafe8acf433?w=600&h=600&fit=crop&auto=format&q=80", emoji: "🎒", tag: "New" },
  { id: 3, name: "Sunglasses", price: 599, image: "https://images.unsplash.com/photo-1747731141445-7656d7467969?w=600&h=600&fit=crop&auto=format&q=80", emoji: "🕶️", tag: "Trending" },
  { id: 4, name: "Smart Watch", price: 2499, image: "https://images.unsplash.com/photo-1723622555972-37af178c623a?w=600&h=600&fit=crop&auto=format&q=80", emoji: "⌚", tag: "Popular" },
  { id: 5, name: "Running Sneakers", price: 1999, image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&h=600&fit=crop&auto=format&q=80", emoji: "👟", tag: "Sale" },
  { id: 6, name: "Steel Water Bottle", price: 349, image: "https://images.unsplash.com/photo-1544003484-3cd181d17917?w=600&h=600&fit=crop&auto=format&q=80", emoji: "🧴", tag: "New" }
];

// cart items are saved as {id, qty}. We get them from localStorage
var cart = JSON.parse(localStorage.getItem("cart")) || [];

// save cart so it stays after refresh
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// find a product using its id
function findProduct(id) {
  for (var i = 0; i < products.length; i++) {
    if (products[i].id == id) {
      return products[i];
    }
  }
}

// make the photo html. If the photo is not found, the image hides itself
// and the emoji behind it is visible
function makePhoto(p) {
  return "<img src='" + p.image + "' alt='" + p.name + "' onerror=\"this.style.display='none'\">";
}

// show all products on the page
function showProducts() {
  var box = document.getElementById("products");
  box.innerHTML = "";

  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    box.innerHTML +=
      "<div class='product'>" +
        "<div class='photo'>" +
          "<span class='tag'>" + p.tag + "</span>" +
          p.emoji + makePhoto(p) +
        "</div>" +
        "<div class='product-info'>" +
          "<h3>" + p.name + "</h3>" +
          "<p class='price'>₹ " + p.price.toLocaleString("en-IN") + "</p>" +
          "<button class='add-btn' onclick='addToCart(" + p.id + ")'>Add to Cart</button>" +
        "</div>" +
      "</div>";
  }
}

// add product to cart (if it is already there, increase quantity)
function addToCart(id) {
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id == id) {
      cart[i].qty = cart[i].qty + 1;
      saveCart();
      showCart();
      return;
    }
  }

  cart.push({ id: id, qty: 1 });
  saveCart();
  showCart();
}

// increase or decrease quantity (change is +1 or -1)
function changeQty(id, change) {
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id == id) {
      cart[i].qty = cart[i].qty + change;

      // if quantity becomes 0, remove the item
      if (cart[i].qty <= 0) {
        cart.splice(i, 1);
      }
      break;
    }
  }
  saveCart();
  showCart();
}

// remove one product from cart
function removeItem(id) {
  cart = cart.filter(function (item) {
    return item.id != id;
  });
  saveCart();
  showCart();
}

// remove everything
function clearCart() {
  cart = [];
  saveCart();
  showCart();
}

// show cart items, count and total
function showCart() {
  var box = document.getElementById("cartItems");
  box.innerHTML = "";

  var total = 0;
  var count = 0;

  if (cart.length == 0) {
    box.innerHTML = "<p class='empty'>Your cart is empty.<br>Add something you like!</p>";
  }

  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    var p = findProduct(item.id);
    var itemTotal = p.price * item.qty;

    total = total + itemTotal;
    count = count + item.qty;

    box.innerHTML +=
      "<div class='cart-item'>" +
        "<div class='thumb'>" + p.emoji + makePhoto(p) + "</div>" +
        "<div class='item-details'>" +
          "<div class='name'>" + p.name + "</div>" +
          "<div class='each'>₹ " + p.price.toLocaleString("en-IN") + " each</div>" +
          "<div class='qty'>" +
            "<button onclick='changeQty(" + p.id + ", -1)'>−</button>" +
            "<span>" + item.qty + "</span>" +
            "<button onclick='changeQty(" + p.id + ", 1)'>+</button>" +
          "</div>" +
        "</div>" +
        "<div class='item-right'>" +
          "<div class='item-total'>₹ " + itemTotal.toLocaleString("en-IN") + "</div>" +
          "<button class='remove-btn' onclick='removeItem(" + p.id + ")'>Remove</button>" +
        "</div>" +
      "</div>";
  }

  document.getElementById("total").textContent = total.toLocaleString("en-IN");
  document.getElementById("count").textContent = count;
}

// run when page opens
showProducts();
showCart();
