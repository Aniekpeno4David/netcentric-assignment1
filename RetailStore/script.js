/* Shopping Cart */
let cart = JSON.parse(localStorage.getItem('retailCart')) || { total: 0, count: 0 };

/* Update header badge on load */
updateHeaderBadge();

function updateHeaderBadge() {
    const badge = document.getElementById('headerCartCount');
    if (badge) {
        badge.textContent = cart.count;
    }
    /* Update product page summary if present */
    const countEl = document.getElementById('count');
    const totalEl = document.getElementById('total');
    if (countEl) countEl.textContent = cart.count;
    if (totalEl) totalEl.textContent = cart.total.toLocaleString();
}

function addToCart(name, price) {
    cart.count += 1;
    cart.total += price;
    localStorage.setItem('retailCart', JSON.stringify(cart));
    updateHeaderBadge();

    /* Provide visual feedback */
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = 'Added!';
    btn.style.background = '#22C55E';
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
    }, 800);
}

function checkout() {
    if (cart.count === 0) {
        alert('🛒 Your cart is empty. Add some products first!');
    } else {
        alert(
            'Checkout Successful!\n\n' +
            'Items: ' + cart.count + '\n' +
            'Total: $' + cart.total.toLocaleString() + '\n\n' +
            'Thank you for shopping with us!'
        );
        /* Reset cart */
        cart = { total: 0, count: 0 };
        localStorage.setItem('retailCart', JSON.stringify(cart));
        updateHeaderBadge();
    }
}

/* Search Products */
function searchProducts() {
    const input = document.getElementById('search').value.toLowerCase();
    const products = document.getElementsByClassName('product-item');

    for (let i = 0; i < products.length; i++) {
        const name = products[i].getAttribute('data-name') || '';
        if (name.includes(input)) {
            products[i].style.display = 'block';
        } else {
            products[i].style.display = 'none';
        }
    }
}

/* Contact Form Validation */
function handleContact(e) {
    e.preventDefault();
    const name = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (name && email && message) {
        document.getElementById('contactMessage').innerHTML =
            'Thank you, ' + name + '! Your message has been sent successfully.';
        document.getElementById('contactForm').reset();
    } else {
        alert('Please fill in all fields.');
    }
    return false;
}

/* Auto-highlight active nav link */
document.addEventListener('DOMContentLoaded', function () {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
});