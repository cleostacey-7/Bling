if (document.readyState == 'loading') {
    document.addEventListener('DOMContentLoaded', ready)
} else {
    ready()
}

function ready() {
    // 🔹 Add to cart buttons (on charms or other shop pages)
    var addToCartButtons = document.getElementsByClassName('shop-item-button')
    for (var i = 0; i < addToCartButtons.length; i++) {
        var button = addToCartButtons[i]
        button.addEventListener('click', addToCartClicked)
    }

    // 🔹 Only run these if we're on the shopping cart page
    var cartSection = document.getElementsByClassName('cart-items')[0]
    if (cartSection) {
        var removeCartItemButtons = document.getElementsByClassName('btn-danger')
        for (var i = 0; i < removeCartItemButtons.length; i++) {
            var button = removeCartItemButtons[i]
            button.addEventListener('click', removeCartItem)
        }

        var quantityInputs = document.getElementsByClassName('cart-quantity-input')
        for (var i = 0; i < quantityInputs.length; i++) {
            var input = quantityInputs[i]
            input.addEventListener('change', quantityChanged)
        }

        var purchaseButton = document.getElementsByClassName('btn-purchase')[0]
        if (purchaseButton) {
            purchaseButton.addEventListener('click', purchaseClicked)
        }

        // Saved cart items on the shopping cart page
        loadCartFromStorage()
    }
}


// 🛒 Add item to localStorage when clicked
function addToCartClicked(event) {
    var button = event.target
    var shopItem = button.closest('.shop-item')
    var title = shopItem.getElementsByClassName('shop-item-title')[0].innerText
    var price = shopItem.getElementsByClassName('shop-item-price')[0].innerText
    var imageSrc = shopItem.getElementsByClassName('shop-item-image')[0].src

    // Save to localStorage (no on-page cart update here)
    var cart = JSON.parse(localStorage.getItem('cart')) || []
    if (!cart.find(item => item.title === title)) {
        cart.push({ title, price, imageSrc, quantity: 1 })
        localStorage.setItem('cart', JSON.stringify(cart))
        alert(title + " added to cart!")
    } else {
        alert('This item is already in your cart!')
    }
}

// 🛒 Load saved items (only runs on shoppingcart.html)
function loadCartFromStorage() {
    var savedCart = JSON.parse(localStorage.getItem('cart')) || []
    var cartItems = document.getElementsByClassName('cart-items')[0]
    if (!cartItems) return

    for (var i = 0; i < savedCart.length; i++) {
        var item = savedCart[i]
        addItemToCart(item.title, item.price, item.imageSrc)
    }
    updateCartTotal()
}

// 🛍 Purchase button clicked
function purchaseClicked() {
    alert('Thank you for your purchase!')
    var cartItems = document.getElementsByClassName('cart-items')[0]
    while (cartItems.hasChildNodes()) {
        cartItems.removeChild(cartItems.firstChild)
    }
    localStorage.removeItem('cart') // ✅ clear after purchase
    updateCartTotal()
}

//  Remove individual cart items
function removeCartItem(event) {
    var buttonClicked = event.target
    var title = buttonClicked.parentElement.parentElement
        .getElementsByClassName('cart-item-title')[0].innerText

    // Remove from HTML
    buttonClicked.parentElement.parentElement.remove()

    // Remove from localStorage
    var cart = JSON.parse(localStorage.getItem('cart')) || []
    cart = cart.filter(item => item.title !== title)
    localStorage.setItem('cart', JSON.stringify(cart))

    updateCartTotal()
}

//  Change quantity
function quantityChanged(event) {
    var input = event.target
    if (isNaN(input.value) || input.value <= 0) {
        input.value = 1
    }
    updateCartTotal()
}

//  Add item row in shoppingcart.html
function addItemToCart(title, price, imageSrc) {
    var cartRow = document.createElement('div')
    cartRow.classList.add('cart-row')
    var cartItems = document.getElementsByClassName('cart-items')[0]
    var cartItemNames = cartItems.getElementsByClassName('cart-item-title')

    for (var i = 0; i < cartItemNames.length; i++) {
        if (cartItemNames[i].innerText == title) {
            return // already added visually
        }
    }

    var cartRowContents = `
        <div class="cart-item cart-column">
            <img class="cart-item-image" src="${imageSrc}" width="100" height="100">
            <span class="cart-item-title">${title}</span>
        </div>
        <span class="cart-price cart-column">${price}</span>
        <div class="cart-quantity cart-column">
            <input class="cart-quantity-input" type="number" value="1">
            <button class="btn btn-danger" type="button">REMOVE</button>
        </div>`
    cartRow.innerHTML = cartRowContents
    cartItems.append(cartRow)

    cartRow.getElementsByClassName('btn-danger')[0].addEventListener('click', removeCartItem)
    cartRow.getElementsByClassName('cart-quantity-input')[0].addEventListener('change', quantityChanged)
}

//  Update cart total
function updateCartTotal() {
    var cartItemContainer = document.getElementsByClassName('cart-items')[0]
    if (!cartItemContainer) return
    var cartRows = cartItemContainer.getElementsByClassName('cart-row')
    var total = 0

    for (var i = 0; i < cartRows.length; i++) {
        var cartRow = cartRows[i]
        var priceElement = cartRow.getElementsByClassName('cart-price')[0]
        var quantityElement = cartRow.getElementsByClassName('cart-quantity-input')[0]
        var price = parseFloat(priceElement.innerText.replace('£', ''))
        var quantity = quantityElement.value
        total += price * quantity
    }

    total = Math.round(total * 100) / 100
    var totalElement = document.getElementsByClassName('cart-total-price')[0]
    if (totalElement) {
        totalElement.innerText = '£' + total
    }
}
