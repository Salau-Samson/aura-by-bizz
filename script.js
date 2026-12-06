const categoryButtons = document.querySelectorAll(".category-btn");
const productCards = document.querySelectorAll(".product-card");
const searchInput = document.querySelector("#search-input");
const noProducts = document.querySelector("#no-products");

let selectedCategory = "All";

function filterProducts() {
    const searchText = searchInput.value.toLowerCase().trim();
    let visibleProducts = 0;

    productCards.forEach(card => {
        const productName = card.querySelector("h3").textContent.toLowerCase();
        const productCategory = card.dataset.category.toLowerCase();

        const matchesSearch = productName.includes(searchText);
        const matchesCategory =
            selectedCategory.toLowerCase() === "all" ||
            productCategory === selectedCategory.toLowerCase();

        if (matchesSearch && matchesCategory) {
            card.style.display = "";
            visibleProducts++;
        } else {
            card.style.display = "none";
        }
    });

    noProducts.style.display = visibleProducts === 0 ? "block" : "none";
}
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectedCategory = button.dataset.category;

        categoryButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        filterProducts();
    });
});

searchInput.addEventListener("input", filterProducts);

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.category;

        // Highlight the selected category
        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Show matching products
        productCards.forEach(card => {
            const productCategory = card.dataset.category;

            if (
                selectedCategory === "All" ||
                productCategory === selectedCategory
            ) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });

    });
});



let cart = [];

const cartButton = document.querySelector(".cart-button");
const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");

function updateCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is currently empty.</p>";
    }

    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartItems.innerHTML += `
            <div class="cart-item">
                <p><strong>${item.name}</strong></p>
                <p>Colour: ${item.colour}</p>
                <div class="cart-quantity">
    <button onclick="changeQuantity(${index}, -1)">−</button>
    <span>${item.quantity}</span>
    <button onclick="changeQuantity(${index}, 1)">+</button>
</div>
                <p>Price: ₦${itemTotal.toLocaleString()}</p>
                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    cartTotal.textContent = `Total: ₦${total.toLocaleString()}`;
    cartButton.textContent = `🛍️ Cart (${cart.length})`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// QUICK VIEW - ADD TO CART
const quickViewAdd = document.querySelector("#quick-view-add");
let currentProductOutOfStock = false;

quickViewAdd.addEventListener("click", () => {

if (currentProductOutOfStock) {
     alert("Sorry, this product is currently out of stock.");
     return;
}
    const name = quickViewName.textContent;
    const price = Number(
        quickViewPrice.textContent.replace(/[₦,]/g, "")
    );

    const colourInputs = quickViewOptions.querySelectorAll(".colour-quantity");

    // Products with multiple colour choices
    if (colourInputs.length > 0) {
        let added = false;

        colourInputs.forEach(input => {
            const quantity = Number(input.value);

            if (Number.isInteger(quantity) && quantity > 0) {
                cart.push({
                    name,
                    price,
                    quantity,
                    colour: input.dataset.colour
                });
                added = true;
            }
        });

        if (!added) {
            alert("Please select at least one colour and quantity.");
            return;
        }

    } else {
        // Products with one colour or watch variations
        const quantity = Number(
            document.querySelector("#quick-view-quantity").value
        );

        if (!Number.isInteger(quantity) || quantity < 1) {
            alert("Please enter a valid quantity.");
            return;
        }

        const watchDesign = quickViewOptions.querySelector(".watch-design");
        const watchColour = quickViewOptions.querySelector(".watch-colour");
        const colourSelect = quickViewOptions.querySelector(".product-colour");

        let colour = "Default";

        if (watchDesign && watchColour) {
            colour = watchDesign.value + " - " + watchColour.value;
        } else if (colourSelect) {
            colour = colourSelect.value;
        }

        cart.push({ name, price, quantity, colour });
    }

    updateCart();
    quickViewModal.style.display = "none";

    alert(name + " added to cart!");
});

// CLEAR CART
const clearCartButton = document.querySelector("#clear-cart");

if (clearCartButton) {
    clearCartButton.addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Your cart is already empty.");
            return;
        }

        if (confirm("Are you sure you want to clear your cart?")) {
            cart = [];
            updateCart();
            alert("Your cart has been cleared!");
        }
    });
}

function changeQuantity(index, amount) {
    const newQuantity = cart[index].quantity + amount;

    if (newQuantity < 1) {
        return;
    }

    cart[index].quantity = newQuantity;
    updateCart();
}


updateCart();


const checkoutButton = document.querySelector("#checkout-button");

checkoutButton.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add products first.");
        return;
    }
const customerName = document.querySelector("#customer-name").value.trim();
const customerPhone = document.querySelector("#customer-phone").value.trim();
const customerAddress = document.querySelector("#customer-address").value.trim();

if (!customerName || !customerPhone || !customerAddress) {
    alert("Please fill in all your customer details before ordering.");
    return;
}

let message = `Hello AURA BY BIZZ 💕\n\nI would like to place an order:\n\n`;message += `CUSTOMER DETAILS:
Name: ${customerName}
Phone: ${customerPhone}
Delivery Address: ${customerAddress}

`;

    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        message += `${index + 1}. ${item.name}\n`;
        message += `Colour: ${item.colour}\n`;
        message += `Quantity: ${item.quantity}\n`;
        message += `Price: ₦${itemTotal.toLocaleString()}\n\n`;
    });

    message += `TOTAL: ₦${total.toLocaleString()}\n\n`;
    message += "Please confirm my order. Thank you! 💕";

    const phoneNumber = "2349169680106";
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
});

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }
});

document.querySelectorAll("#nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

document.addEventListener("click", (event) => {
    if (
        navLinks.classList.contains("active") &&
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    }
});
const backToTop = document.querySelector("#back-to-top");

if (backToTop) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
// AURA BY BIZZ - PRODUCT DETAILS

const quickViewModal = document.querySelector("#quick-view-modal");
const closeQuickView = document.querySelector("#close-quick-view");

// QUICK VIEW QUANTITY CONTROLS
const quickViewQuantityInput = document.querySelector("#quick-view-quantity");
const quantityMinus = document.querySelector("#quantity-minus");
const quantityPlus = document.querySelector("#quantity-plus");

quantityMinus.addEventListener("click", () => {
    let quantity = Number(quickViewQuantityInput.value);

    if (quantity > 1) {
        quickViewQuantityInput.value = quantity - 1;
    }
});

quantityPlus.addEventListener("click", () => {
    let quantity = Number(quickViewQuantityInput.value);
    quickViewQuantityInput.value = quantity + 1;
});

const quickViewImage = document.querySelector("#quick-view-image");
const quickViewName = document.querySelector("#quick-view-name");
const quickViewPrice = document.querySelector("#quick-view-price");
const quickViewDescription = document.querySelector("#quick-view-description");
const quickViewOptions = document.querySelector("#quick-view-options");

document.querySelectorAll(".product-card").forEach(card => {

    card.addEventListener("click", () => {
currentProductOutOfStock = card.dataset.stock === "out";

        const image = card.querySelector(".product-image img");
        const name = card.querySelector("h3");
        const price = card.querySelector(".price");

        quickViewImage.src = image.src;
        quickViewName.textContent = name.textContent;
        quickViewPrice.textContent = price.textContent;

        quickViewDescription.textContent =
            card.querySelector(".product-description")?.textContent ||
            "Discover more about this beautiful product.";

        quickViewOptions.innerHTML = "";

       const colours = card.querySelector(".colour-quantities");
const colourSelect = card.querySelector(".product-colour");
const watchVariation = card.querySelector(".watch-variation");

const quantitySection = document.querySelector("#quick-view-quantity-section");

if (quantitySection) {
    quantitySection.style.display = colours ? "none" : "flex";
}
if (colours) {
    quickViewOptions.appendChild(colours.cloneNode(true));
    quantitySection.style.display = "none";

} else if (watchVariation) {
    quickViewOptions.appendChild(watchVariation.cloneNode(true));

} else if (colourSelect) {
    const label = document.createElement("label");
    label.textContent = "Choose colour:";

    quickViewOptions.appendChild(label);
    quickViewOptions.appendChild(colourSelect.cloneNode(true));
}

        quickViewModal.style.display = "flex";

    });

});

closeQuickView.addEventListener("click", () => {
 const isOutOfStock = card.dataset.stock === "out";

quickViewAdd.disabled = isOutOfStock;
quickViewAdd.textContent = isOutOfStock
    ? "Out of Stock"
    : "Add to Cart";  

 quickViewModal.style.display = "none";
});

quickViewModal.addEventListener("click", event => {
    if (event.target === quickViewModal) {
        quickViewModal.style.display = "none";
    }
});


// AURA BY BIZZ LOADING SCREEN
const loadingScreen = document.querySelector("#loading-screen");

window.addEventListener("load", () => {
    setTimeout(() => {
    loadingScreen.classList.add("hidden");
   }, 2000);
});