// =====================================================
// 1. SHURUAT KI CHEEZEIN
// =====================================================

// Store ka WhatsApp number (0 hata kar aage 92 lagaya hai)
var whatsappNumber = "923243276198";

// Saare products ki list. Har product ki apni details hain.
// name = naam, category = qism, price = qeemat (PKR),
// icon = tasveer, color = card ka rang,
// description = tafseel, featured = true ho to "Featured" ka nishan lagta hai
var products = [
  // Pehle 4 products ki asli tasveer (image) hai, baqi mein emoji icon hai
  { name: "Silicone Mould Set", category: "Moulds", price: 650, icon: "💗", color: "#f7c1cf", description: "Non-stick silicone moulds for chocolates, jellies and candies in fun shapes.", featured: false, image: "images/mould-set.jpg" },
  { name: "Fondastic Sugar Paste White 1 kg", category: "Decorations", price: 1650, icon: "⚪", color: "#eee9f5", description: "Smooth white sugar paste by Milkya Food for covering cakes and making shapes.", featured: false, image: "images/fondant-white.jpg" },
  { name: "Crave Choco Bliss Compound 2 kg", category: "Chocolates", price: 2900, icon: "🍫", color: "#c9a083", description: "Dark and Milky chocolate compound, 2 kg slab for coating, melting and fillings.", featured: true, image: "images/crave-chocolate.jpg" },
  { name: "Happy Birthday Gold Topper", category: "Decorations", price: 400, icon: "🎉", color: "#cfe3c4", description: "Gold acrylic Happy Birthday topper with stick for cakes.", featured: false, image: "images/happy-birthday-topper.jpg" },

  { name: "Fox Balls", category: "Decorations", price: 250, icon: "🔴", color: "#f3dc8a", description: "Shiny decoration balls on stems in red, silver, purple and gold.", featured: false, image: "images/fox-balls.jpg" },
  { name: "Cake Bases (Round & Square)", category: "Tools", price: 90, icon: "⬜", color: "#d9dde3", description: "Strong, sturdy cake bases in many sizes, round and square. Price is per piece.", featured: false, image: "images/cake-bases.jpg" },
  { name: "Chocolate Moulds", category: "Moulds", price: 950, icon: "🍫", color: "#dcc09a", description: "Silicone chocolate moulds in many designs: hearts, flowers, bears, shells and more.", featured: false, image: "images/chocolate-moulds.jpg" },
  { name: "Vanilla Essence 20 ml", category: "Ingredients", price: 450, icon: "🌼", color: "#fbe7a6", description: "Rich vanilla flavour for batters and cream.", featured: false, image: "images/vanilla-essence.jpg" },
  { name: "Icing Sugar", category: "Ingredients", price: 400, icon: "🍚", color: "#eee9f5", description: "Super fine confectioners sugar for glazes, frosting and decorating.", featured: false, image: "images/icing-sugar.jpg" },
  { name: "Cream Cheese 200g", category: "Creams", price: 650, icon: "🧀", color: "#f9efc9", description: "For cheesecakes and red velvet frosting.", featured: false, image: "images/cream-cheese.jpg" },
  { name: "Round Cake Tin 8 inch", category: "Moulds", price: 1200, icon: "🥘", color: "#d9dde3", description: "Aluminium tin with a smooth, even finish.", featured: true, image: "images/round-cake-tin.jpg" },
  { name: "Aluminium Cake Turntable 31 cm", category: "Tools", price: 1800, icon: "🎡", color: "#d9dde3", description: "All-aluminium turntable that rotates 360° for easy cake decorating.", featured: false, image: "images/cake-turntable.jpg" },
  { name: "Muffin Tray 12 cup", category: "Moulds", price: 1100, icon: "🧁", color: "#f3d6a6", description: "Non-stick tray for muffins and cupcakes.", featured: false },

  { name: "Milk Chocolate Chips 500g", category: "Chocolates", price: 850, icon: "🍪", color: "#e7c3a5", description: "Bake-stable chips for cookies and brownies.", featured: false },
  { name: "White Chocolate Block 1 kg", category: "Chocolates", price: 1500, icon: "🤍", color: "#f4ead6", description: "Smooth white chocolate for drips and fillings.", featured: false },
  { name: "Cocoa Powder 250g", category: "Chocolates", price: 600, icon: "🟤", color: "#cfa98c", description: "Unsweetened cocoa for rich cakes.", featured: false },

  { name: "Whipping Cream 1 L", category: "Creams", price: 1100, icon: "🥛", color: "#e6eef7", description: "Whips to stiff peaks for frosting and filling.", featured: true },
  { name: "Buttercream Frosting 500g", category: "Creams", price: 950, icon: "🧈", color: "#fbe7a6", description: "Ready-to-use vanilla buttercream.", featured: false },
  { name: "Chocolate Ganache 500g", category: "Creams", price: 1200, icon: "🍮", color: "#c8a58d", description: "Ready ganache for fillings and drips.", featured: false },

  { name: "Rainbow Sprinkles 100g", category: "Decorations", price: 350, icon: "🌈", color: "#f9c9de", description: "Colourful sprinkles for cakes and cookies.", featured: true },
  { name: "Edible Gold Pearls 50g", category: "Decorations", price: 550, icon: "✨", color: "#f3dc8a", description: "Shiny edible pearls for a premium look.", featured: false },
  { name: "Food Colour Gel Set (6)", category: "Decorations", price: 1100, icon: "🎨", color: "#d8c8f0", description: "Strong gel colours for icing and batter.", featured: false },

  { name: "Piping Bag & Nozzle Set", category: "Tools", price: 750, icon: "🪄", color: "#f7c1cf", description: "24 nozzles with reusable piping bags.", featured: true },
  { name: "Offset Spatula", category: "Tools", price: 500, icon: "🔪", color: "#e6eef7", description: "Spreads icing smoothly on cakes.", featured: false },
  { name: "Digital Kitchen Scale", category: "Tools", price: 1300, icon: "⚖️", color: "#cfe3c4", description: "Accurate to 1 g, up to 5 kg.", featured: false },

  { name: "Baking Powder 100g", category: "Ingredients", price: 250, icon: "🥄", color: "#f4ead6", description: "Helps cakes and muffins rise.", featured: false },
];

// Har product ko ek number (id) do: 0, 1, 2, 3 ...
for (var i = 0; i < products.length; i++) {
  products[i].id = i;
}

// Category buttons ki list
var categories = ["All", "Moulds", "Chocolates", "Creams", "Decorations", "Tools", "Ingredients"];

// Ye 3 cheezein yaad rakhne ke liye hain
var selectedCategory = "All";   // abhi kaunsi category chuni hai
var searchText = "";            // search box mein kya likha hai
var cart = {};                  // cart: { productId: quantity }, jaise { 0: 2, 5: 1 }

// HTML ke dabbe (elements) pakar kar variables mein rakh lo
var categoryButtons = document.getElementById("categoryButtons");
var productGrid = document.getElementById("productGrid");
var searchBox = document.getElementById("searchBox");
var cartBox = document.getElementById("cartBox");
var cartItems = document.getElementById("cartItems");
var cartCount = document.getElementById("cartCount");
var cartTotal = document.getElementById("cartTotal");
var orderButton = document.getElementById("orderButton");
var messagePopup = document.getElementById("messagePopup");


// =====================================================
// 2. CHHOTE MADAD GAR FUNCTIONS
// =====================================================

// Number ko "PKR 1,200" jaisa likhta hai
function formatPrice(number) {
  return "PKR " + number.toLocaleString("en-PK");
}

// Neeche chhota sa message 2 second ke liye dikhata hai
function showMessage(text) {
  messagePopup.textContent = text;
  messagePopup.classList.add("visible");

  setTimeout(function () {
    messagePopup.classList.remove("visible");
  }, 2000);
}


// =====================================================
// 3. CATEGORY BUTTONS aur PRODUCTS DIKHANA
// =====================================================

// Category ke buttons banata hai
function showCategoryButtons() {
  var html = "";

  for (var i = 0; i < categories.length; i++) {
    var name = categories[i];
    var activeClass = "";

    // Jo category chuni hui hai usko "active" class do
    if (name === selectedCategory) {
      activeClass = "active";
    }

    html = html + '<button class="' + activeClass + '" data-category="' + name + '">' + name + '</button>';
  }

  categoryButtons.innerHTML = html;
}

// Products ke cards banata hai (category aur search ke hisaab se)
function showProducts() {
  var html = "";
  var found = 0;   // kitne products mile

  for (var i = 0; i < products.length; i++) {
    var p = products[i];

    // Check 1: kya category theek hai?
    var categoryOk = (selectedCategory === "All" || p.category === selectedCategory);

    // Check 2: kya search ka lafz naam ya description mein hai?
    var allText = (p.name + " " + p.category + " " + p.description).toLowerCase();
    var searchOk = allText.indexOf(searchText) !== -1;

    // Dono theek hon tabhi card dikhao
    if (categoryOk && searchOk) {
      found = found + 1;

      html = html + '<article class="card">';

      if (p.featured) {
        html = html + '<span class="featured-tag">Featured</span>';
      }

      // Agar product ki tasveer (image) hai to wo dikhao, warna emoji icon
      if (p.image) {
        html = html + '<div class="card-picture photo"><img src="' + p.image + '" alt="' + p.name + '"></div>';
      } else {
        html = html + '<div class="card-picture" style="background:' + p.color + '">' + p.icon + '</div>';
      }
      html = html + '<div class="card-body">';
      html = html + '<small>' + p.category + '</small>';
      html = html + '<h3>' + p.name + '</h3>';
      html = html + '<p>' + p.description + '</p>';
      html = html + '<div class="card-bottom">';
      html = html + '<span class="price">' + formatPrice(p.price) + '</span>';
      html = html + '<button class="add-button" data-id="' + p.id + '">Add to cart</button>';
      html = html + '</div></div></article>';
    }
  }

  // Koi product na mile to ye likha dikhao
  if (found === 0) {
    html = '<p class="nothing-found">No products found. Try another word or category.</p>';
  }

  productGrid.innerHTML = html;
}


// =====================================================
// 4. CART KA KAAM
// =====================================================

// Product ko cart mein daalta hai
function addToCart(productId) {
  if (cart[productId]) {
    // Pehle se cart mein hai: quantity 1 barha do
    cart[productId] = cart[productId] + 1;
  } else {
    // Pehli baar: quantity 1 rakho
    cart[productId] = 1;
  }

  showCart();
  showMessage(products[productId].name + " added");
}

// Quantity barhata (+1) ya ghatata (-1) hai
function changeQuantity(productId, change) {
  cart[productId] = cart[productId] + change;

  // Quantity 0 ho jaye to cart se hata do
  if (cart[productId] <= 0) {
    delete cart[productId];
  }

  showCart();
}

// Cart ka dabba dobara banata hai, total nikalta hai aur WhatsApp ka link banata hai
function showCart() {
  var html = "";
  var total = 0;           // kul qeemat
  var totalItems = 0;      // kul items
  var message = "Assalam o Alaikum, I want to order:\n";

  var ids = Object.keys(cart);   // cart mein jitne products hain unke id

  for (var i = 0; i < ids.length; i++) {
    var id = ids[i];
    var p = products[id];
    var quantity = cart[id];
    var lineTotal = p.price * quantity;   // is product ki kul qeemat

    total = total + lineTotal;
    totalItems = totalItems + quantity;

    // WhatsApp message mein ye line jorr do
    message = message + quantity + " x " + p.name + " = " + formatPrice(lineTotal) + "\n";

    html = html + '<div class="cart-line">';
    html = html + '<b>' + p.name + '<br><small>' + formatPrice(p.price) + '</small></b>';
    html = html + '<span class="quantity">';
    html = html + '<button data-id="' + id + '" data-change="-1">−</button> ' + quantity + ' ';
    html = html + '<button data-id="' + id + '" data-change="1">+</button>';
    html = html + '</span>';
    html = html + '<span>' + formatPrice(lineTotal) + '</span>';
    html = html + '</div>';
  }

  // Cart khali ho to ye likha dikhao
  if (ids.length === 0) {
    html = '<p class="nothing-found">Your cart is empty. Add some baking products.</p>';
  }

  cartItems.innerHTML = html;
  cartTotal.textContent = formatPrice(total);
  cartCount.textContent = totalItems;

  message = message + "Total: " + formatPrice(total);

  // WhatsApp ka link: number + message (encodeURIComponent message ko link ke layak banata hai)
  if (totalItems > 0) {
    orderButton.href = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
  } else {
    orderButton.href = "#";
  }
}


// =====================================================
// 5. BUTTONS DABANE PAR KYA HO (events)
// =====================================================

// Category button dabane par
categoryButtons.onclick = function (event) {
  var name = event.target.getAttribute("data-category");

  if (name) {
    selectedCategory = name;
    showCategoryButtons();
    showProducts();
  }
};

// Search box mein likhne par
searchBox.oninput = function () {
  searchText = searchBox.value.trim().toLowerCase();
  showProducts();
};

// "Add to cart" button dabane par
productGrid.onclick = function (event) {
  var id = event.target.getAttribute("data-id");

  if (id !== null) {
    addToCart(Number(id));
  }
};

// Cart ke andar + aur - dabane par
cartItems.onclick = function (event) {
  var id = event.target.getAttribute("data-id");
  var change = event.target.getAttribute("data-change");

  if (id !== null && change !== null) {
    changeQuantity(Number(id), Number(change));
  }
};

// Cart kholna aur band karna
document.getElementById("openCartButton").onclick = function () {
  cartBox.classList.add("open");
};

document.getElementById("closeCartButton").onclick = function () {
  cartBox.classList.remove("open");
};

// Cart khali ho to WhatsApp button na chale
orderButton.onclick = function (event) {
  if (Object.keys(cart).length === 0) {
    event.preventDefault();
    showMessage("Add an item first");
  }
};

// Mobile ka menu kholna aur band karna
var menu = document.getElementById("menu");

document.getElementById("burgerButton").onclick = function () {
  menu.classList.toggle("open");
};

// Menu ke kisi link par dabane par menu band ho jaye
menu.onclick = function () {
  menu.classList.remove("open");
};


// =====================================================
// 6. SLIDER
// =====================================================

var slides = document.querySelectorAll(".slide");   // teeno slides
var currentSlide = 0;                                // abhi kaunsi slide hai
var slideTimer;                                      // apne aap badalne wala timer

// Ek slide dikhata hai, baqi chhupa deta hai
function showSlide(number) {
  // Aakhri se aage jaye to pehli par wapas, pehli se peeche jaye to aakhri par
  if (number >= slides.length) {
    number = 0;
  }
  if (number < 0) {
    number = slides.length - 1;
  }

  currentSlide = number;

  for (var i = 0; i < slides.length; i++) {
    if (i === currentSlide) {
      slides[i].classList.add("show");
    } else {
      slides[i].classList.remove("show");
    }
  }
}

// Har 5 second baad slide apne aap badalti hai
function startAutoSlide() {
  clearInterval(slideTimer);

  slideTimer = setInterval(function () {
    showSlide(currentSlide + 1);
  }, 5000);
}

document.getElementById("prevButton").onclick = function () {
  showSlide(currentSlide - 1);
  startAutoSlide();
};

document.getElementById("nextButton").onclick = function () {
  showSlide(currentSlide + 1);
  startAutoSlide();
};

// Slide ke "See chocolates" jaise button dabane par wo category khul jaye
for (var s = 0; s < slides.length; s++) {
  var link = slides[s].querySelector("[data-category]");

  if (link) {
    link.onclick = function (event) {
      selectedCategory = event.target.getAttribute("data-category");
      showCategoryButtons();
      showProducts();
    };
  }
}


// =====================================================
// 7. CONTACT FORM CHECK
// =====================================================

document.getElementById("contactForm").onsubmit = function (event) {
  event.preventDefault();   // page ko dobara load hone se roko

  var name = document.getElementById("nameInput").value.trim();
  var email = document.getElementById("emailInput").value.trim();
  var text = document.getElementById("messageInput").value.trim();

  // Email ka sahi shakal wala pattern (kuch@kuch.kuch)
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var nameOk = name.length >= 3;
  var emailOk = emailPattern.test(email);
  var textOk = text.length >= 10;

  // Ghalti ho to laal message likho, theek ho to khali chhor do
  document.getElementById("nameError").textContent = nameOk ? "" : "Enter your name (at least 3 letters).";
  document.getElementById("emailError").textContent = emailOk ? "" : "Enter a valid email address.";
  document.getElementById("messageError").textContent = textOk ? "" : "Message must be at least 10 characters.";

  // Teeno theek hon to form khali karo aur shukriya ka message
  if (nameOk && emailOk && textOk) {
    event.target.reset();
    showMessage("Message sent. Thank you!");
  }
};


// =====================================================
// 8. PAGE KHULTE HI YE CHALAO
// =====================================================
showCategoryButtons();
showProducts();
showCart();
startAutoSlide();
