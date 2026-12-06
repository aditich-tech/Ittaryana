/* ==========================================
   ITTARYANA - PREMIUM ATTARS
   JavaScript Interactivity & Rendering
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. PRODUCT DATA MATRIX (7 ATTARS)
  const products = [
    {
      id: 'rose-gulab',
      name: 'Rose Gulab Attar',
      mrp: 150,
      final: 120,
      discount: '20% OFF',
      image: 'assets/attars/Rose.svg'
    },
    {
      id: 'chandan-sandal',
      name: 'Chandan Sandal Attar',
      mrp: 150,
      final: 120,
      discount: '20% OFF',
      image: 'assets/attars/chandan.svg'
    },
    {
      id: 'mogra',
      name: 'Mogra Attar',
      mrp: 150,
      final: 120,
      discount: '20% OFF',
      image: 'assets/attars/mogra.svg'
    },
    {
      id: 'mitti',
      name: 'Mitti Attar',
      mrp: 150,
      final: 120,
      discount: '20% OFF',
      image: 'assets/attars/mitti.svg'
    },
    {
      id: 'white-oud',
      name: 'White Oud',
      mrp: 180,
      final: 140,
      discount: '20% OFF',
      image: 'assets/attars/white-oud.svg'
    },
    {
      id: 'silky-oud',
      name: 'Silky Oud',
      mrp: 180,
      final: 140,
      discount: '20% OFF',
      image: 'assets/attars/silky-oud.svg'
    },
    {
      id: 'euro-sports',
      name: 'Euro Sports',
      mrp: 180,
      final: 140,
      discount: '20% OFF',
      image: 'assets/attars/euro-sports.svg'
    }
  ];

  // 2. RENDER PRODUCT CARDS & ORDER CTA BUTTON
  const productsGrid = document.getElementById('productsGrid');

  if (productsGrid) {
    let gridHTML = '';

    // Render 7 attar product cards
    products.forEach(product => {
      gridHTML += `
        <article class="product-card" id="card-${product.id}">
          <div class="product-image-wrap">
            <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy" />
          </div>
          <div class="product-info-row">
            <div class="product-text-box">
              <h3 class="product-title">${product.name}</h3>
              <div class="price-row">
                <span class="price-final">₹${product.final}</span>
                <span class="price-mrp">₹${product.mrp}</span>
              </div>
            </div>
            <div class="discount-badge">${product.discount}</div>
          </div>
        </article>
      `;
    });

    productsGrid.innerHTML = gridHTML;
  }

  // 3. THEME TOGGLING LOGIC
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const brandLogoImg = document.getElementById('brandLogo');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (brandLogoImg) {
      if (theme === 'dark') {
        brandLogoImg.src = 'assets/logos/Logo-dark.svg';
      } else {
        brandLogoImg.src = 'assets/logos/Logo-light.svg';
      }
    }
    localStorage.setItem('ittaryana_theme', theme);
  }

  // Detect Saved Theme or System Preference
  const savedTheme = localStorage.getItem('ittaryana_theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme ? savedTheme : (systemPrefersDark ? 'dark' : 'light');

  applyTheme(initialTheme);

  // Toggle button click listener
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      applyTheme(newTheme);
    });
  }
});
