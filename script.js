document.addEventListener("DOMContentLoaded", () => {
  
  // Elements
  const header = document.querySelector(".site-header");

  // Fetch Products & Populate Grids
  fetch("products.json")
    .then((response) => response.json())
    .then((products) => {
      // Map categories to grids
      populateGrid(products, "Huiles essentielles", "grid-essential-oils"); 
      populateGrid(products, "Huiles visage", "grid-face-care");
      populateGrid(products, "Huiles cheveux", "grid-hair-care");
      
      // Best Sellers / Featured (using 'Huiles argan' for variety or just random)
      populateGrid(products, "Huiles argan", "grid-featured");
    })
    .catch((error) => {
      console.error("Error fetching products:", error);
    });

  // Render Function
  function populateGrid(allProducts, categoryKeyword, targetId) {
    const container = document.getElementById(targetId);
    if (!container) return;

    // Filter logic: loosened to include partial matches
    const filtered = allProducts.filter(p => 
        p.category.toLowerCase().includes(categoryKeyword.toLowerCase())
    );
    
    // Take first 4 items - FOR FEATURED take 8 if ID is grid-featured
    let limit = targetId === 'grid-featured' ? 8 : 6;
    const items = filtered.slice(0, limit);

    if(items.length === 0) {
        container.innerHTML = '<p>No products found.</p>';
        return;
    }

    items.forEach(product => {
        const imagePath = product.image_principale ? product.image_principale : 'https://via.placeholder.com/300';
        let promoBadge = product.promo ? `<span class="product-badge">${product.promo}</span>` : '';
        
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image-container">
                ${promoBadge}
                <a href="product.html?id=${product.id}">
                    <img src="${imagePath}" alt="${product.name}" class="product-image" loading="lazy">
                </a>
                <div class="product-actions">
                    <button class="action-btn" onclick="Cart.add({id:${product.id}, name:'${product.name.replace(/'/g, "\\'")}', new_price:'${product.new_price}', image_principale:'${imagePath}'})" title="Add to Cart"><i class="fas fa-shopping-bag"></i></button>
                    <a href="product.html?id=${product.id}" class="action-btn" title="View Details"><i class="fas fa-eye"></i></a>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title"><a href="product.html?id=${product.id}">${product.name}</a></h3>
                <div class="product-price">
                    <span class="new-price">${product.new_price}</span>
                    ${product.old_price ? `<span class="old-price">${product.old_price}</span>` : ''}
                </div>
            </div>
        `;
        container.appendChild(card);
    });
  }

  // Scroll Header Effect
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Mobile Menu
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger) {
    hamburger.addEventListener("click", () => {
        navLinks.style.display = navLinks.style.display === "flex" ? "none" : "flex";
        navLinks.classList.toggle("nav-active");
    });
  }
});
