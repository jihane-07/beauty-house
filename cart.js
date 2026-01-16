const Cart = {
    key: 'luxe_essence_cart',
    
    // Get cart from local storage
    get() {
        return JSON.parse(localStorage.getItem(this.key)) || [];
    },

    // Save cart to local storage
    save(cart) {
        localStorage.setItem(this.key, JSON.stringify(cart));
        this.updateCount();
    },

    // Add item to cart
    add(product, quantity = 1) {
        let cart = this.get();
        const existingItem = cart.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.new_price, // Assuming string like "120.00 Dhs"
                image: product.image_principale,
                quantity: quantity
            });
        }

        this.save(cart);
        this.showToast('Produit ajouté au panier !');
    },

    // Remove item from cart
    remove(id) {
        let cart = this.get();
        cart = cart.filter(item => item.id !== id);
        this.save(cart);
    },

    // Update item quantity
    updateQuantity(id, quantity) {
        let cart = this.get();
        const item = cart.find(item => item.id === id);
        if (item) {
            item.quantity = parseInt(quantity);
            if (item.quantity <= 0) {
                this.remove(id);
                return;
            }
        }
        this.save(cart);
    },

    // Clear cart
    clear() {
        localStorage.removeItem(this.key);
        this.updateCount();
    },

    // Get total count of items
    getCount() {
        const cart = this.get();
        return cart.reduce((total, item) => total + item.quantity, 0);
    },

    // Get total price (helper to parse currency string)
    getTotal() {
        const cart = this.get();
        return cart.reduce((total, item) => {
            // Remove " Dhs" or " dhs" and parse float
            const price = parseFloat(item.price.replace(/[^\d.]/g, ''));
            return total + (price * item.quantity);
        }, 0).toFixed(2);
    },

    // Update UI count
    updateCount() {
        const countElements = document.querySelectorAll('.cart-count');
        const count = this.getCount();
        countElements.forEach(el => {
            el.textContent = count;
            el.style.display = count > 0 ? 'flex' : 'none';
        });
    },

    // Toast Notification
    showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('show');
        }, 100);

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }
};

// Initialize count on load
document.addEventListener('DOMContentLoaded', () => {
    Cart.updateCount();
});
