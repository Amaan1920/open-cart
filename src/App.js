import React, { useState, useMemo } from "react";

// --- Global Styles ---
// Using a style tag for vanilla CSS to keep everything in one file.
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

    :root {
      --primary-color: #0d9488; /* Teal */
      --secondary-color: #f0fdfa; /* Light Teal */
      --text-color: #334155;
      --light-gray: #f1f5f9;
      --dark-gray: #64748b;
      --white: #ffffff;
      --font-family: 'Poppins', sans-serif;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body, html {
      height: 100%;
    }
    
    #root {
        height: 100%;
    }

    body {
      font-family: var(--font-family);
      color: var(--text-color);
      background-color: var(--white);
      line-height: 1.6;
    }
    
    .app-wrapper {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }

    /* --- Animations --- */
    @keyframes marquee {
      0% { transform: translateX(100%); }
      100% { transform: translateX(-100%); }
    }

    /* --- Component Styles --- */
    .app-header {
      background-color: var(--white);
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
      padding: 1rem 0;
      position: sticky;
      top: 0;
      z-index: 50;
    }

    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary-color);
      text-decoration: none;
    }

    .nav-links {
      display: flex;
      gap: 1.5rem;
      list-style: none;
    }
    
    .nav-right-group {
        display: flex;
        align-items: center;
        gap: 1.5rem;
    }

    .nav-link {
      text-decoration: none;
      color: var(--dark-gray);
      font-weight: 500;
      transition: color 0.3s ease;
      position: relative;
      padding-bottom: 4px;
      display: flex;
      align-items: center;
    }

    .nav-link:hover {
      color: var(--primary-color);
    }

    .nav-link.active {
      color: var(--primary-color);
      font-weight: 600;
    }

    .nav-link.active::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 2px;
      background-color: var(--primary-color);
    }
    
    .cart-icon {
        position: relative;
    }
    
    .cart-badge {
        position: absolute;
        top: -8px;
        right: -12px;
        background-color: var(--primary-color);
        color: var(--white);
        width: 20px;
        height: 20px;
        border-radius: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 12px;
        font-weight: bold;
        border: 2px solid var(--white);
    }
    
    .main-content {
        flex-grow: 1;
        padding: 2rem 0;
    }

    /* Hero Section */
    .hero {
      background-image: url('https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80');
      background-size: cover;
      background-position: center;
      text-align: center;
      padding: 6rem 1rem;
      border-radius: 8px;
      position: relative;
      overflow: hidden;
      color: var(--white);
    }

    .hero::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: rgba(0, 0, 0, 0.5);
      z-index: 1;
    }
    
    .hero-content {
      position: relative;
      z-index: 2;
    }

    .hero-title {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
    }
    
    .marquee-container {
      width: 100%;
      overflow: hidden;
      white-space: nowrap;
      margin-bottom: 1.5rem;
    }

    .marquee-text {
      display: inline-block;
      animation: marquee 15s linear infinite;
      color: var(--light-gray);
      font-weight: 500;
    }

    .hero-button {
      background-color: #1e40af; /* Blue as requested */
      color: var(--white);
      border: none;
      padding: 0.75rem 1.5rem;
      font-size: 1rem;
      font-weight: 600;
      border-radius: 8px;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    
    .hero-button:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    /* Product Grid & Card */
    .products-section, .page-section {
        padding: 2rem 0;
    }
    .section-title {
        text-align: center;
        font-size: 2rem;
        font-weight: 700;
        margin-bottom: 2rem;
    }
    .product-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 2rem;
    }
    .product-card {
        background-color: var(--white);
        border: 1px solid var(--light-gray);
        border-radius: 8px;
        overflow: hidden;
        text-align: center;
        transition: transform 0.3s, box-shadow 0.3s;
    }
    .product-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 16px rgba(0,0,0,0.1);
    }
    .product-image-container {
      width: 100%;
      padding-top: 100%; /* Aspect ratio 1:1 */
      position: relative;
    }
    .product-image {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .product-info {
        padding: 1rem;
    }
    .product-name {
        font-size: 1.1rem;
        font-weight: 600;
        margin-bottom: 0.5rem;
    }
    .product-price {
        color: var(--primary-color);
        font-weight: 700;
        font-size: 1.2rem;
        margin-bottom: 1rem;
    }
    .add-to-cart-btn {
        background-color: var(--primary-color);
        color: var(--white);
        border: none;
        padding: 0.6rem 1.2rem;
        border-radius: 6px;
        cursor: pointer;
        font-weight: 500;
        width: 100%;
        transition: opacity 0.3s;
    }
    .add-to-cart-btn:hover {
        opacity: 0.9;
    }

    /* Cart Page */
    .cart-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 2rem;
      align-items: start;
    }
     @media (max-width: 768px) {
      .cart-grid {
        grid-template-columns: 1fr;
      }
    }
    .cart-items {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .cart-item {
      display: flex;
      gap: 1rem;
      background: var(--white);
      border: 1px solid var(--light-gray);
      padding: 1rem;
      border-radius: 8px;
      align-items: center;
    }
    .cart-item-img {
      width: 80px;
      height: 80px;
      object-fit: cover;
      border-radius: 4px;
    }
    .cart-item-info {
      flex-grow: 1;
    }
    .cart-item-name {
      font-weight: 600;
      margin-bottom: 0.25rem;
    }
    .cart-item-price {
       color: var(--dark-gray);
    }
    .cart-item-actions {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .quantity-btn {
      background: var(--light-gray);
      border: none;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      cursor: pointer;
      font-weight: bold;
    }
    .cart-summary {
      background: var(--secondary-color);
      padding: 1.5rem;
      border-radius: 8px;
      position: sticky;
      top: 100px;
    }
    .summary-title {
      font-size: 1.5rem;
      font-weight: 600;
      margin-bottom: 1rem;
    }
    .summary-line {
      display: flex;
      justify-content: space-between;
      margin-bottom: 0.75rem;
    }
    .summary-total {
      margin-top: 1rem;
      padding-top: 1rem;
      border-top: 1px solid #c7d2fe;
      font-size: 1.2rem;
      font-weight: 700;
    }
    .checkout-btn {
      width: 100%;
      background-color: var(--primary-color);
      color: var(--white);
      border: none;
      padding: 0.75rem;
      border-radius: 8px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      margin-top: 1rem;
    }

    /* Login & Contact Form */
    .form-container {
      max-width: 400px;
      margin: 0 auto;
      padding: 2rem;
      background: var(--white);
      border: 1px solid var(--light-gray);
      border-radius: 8px;
    }
    .form-group {
      margin-bottom: 1.5rem;
    }
    .form-label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
    }
    .form-input {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid var(--light-gray);
      border-radius: 4px;
      font-size: 1rem;
    }
    .form-button {
      width: 100%;
      padding: 0.75rem;
      background: var(--primary-color);
      color: var(--white);
      border: none;
      border-radius: 4px;
      font-size: 1.1rem;
      cursor: pointer;
    }
    
    /* Footer */
    .app-footer {
        background-color: var(--text-color);
        color: var(--white);
        padding: 2rem 0;
        margin-top: 2rem;
        text-align: center;
    }
    .footer-links {
        margin-bottom: 1rem;
    }
    .footer-links a {
        color: var(--white);
        text-decoration: none;
        margin: 0 0.5rem;
    }
    
    /* Category Filters */
    .filters {
        display: flex;
        justify-content: center;
        gap: 1rem;
        margin-bottom: 2rem;
        flex-wrap: wrap;
    }
    .filter-btn {
        padding: 0.5rem 1rem;
        border: 1px solid var(--light-gray);
        background-color: var(--white);
        border-radius: 20px;
        cursor: pointer;
        transition: background-color 0.3s, color 0.3s;
    }
    .filter-btn.active {
        background-color: var(--primary-color);
        color: var(--white);
        border-color: var(--primary-color);
    }
    
    /* Notification */
    .notification {
      position: fixed;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      background-color: var(--text-color);
      color: var(--white);
      padding: 1rem 1.5rem;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      z-index: 100;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.5s, visibility 0.5s, transform 0.5s;
    }

    .notification.show {
      opacity: 1;
      visibility: visible;
      transform: translate(-50%, -10px);
    }
  `}</style>
);

// --- Sample Product Data ---
const products = [
  // Clothes
  {
    id: 1,
    name: "Classic Cotton T-Shirt",
    price: 1299,
    category: "Clothes",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Slim-Fit Denim Jeans",
    price: 3499,
    category: "Clothes",
    image:
      "https://plus.unsplash.com/premium_photo-1690820317364-3e22c2f68eb4?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    name: "Lightweight Summer Jacket",
    price: 4999,
    category: "Clothes",
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=436&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 4,
    name: "Wool Blend Coat",
    price: 8990,
    category: "Clothes",
    image:
      "https://images.unsplash.com/photo-1620247405612-18f042ea68cf?q=80&w=388&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  // Electronics
  {
    id: 5,
    name: "Wireless Bluetooth Headphones",
    price: 5999,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    name: "Smartwatch with Fitness Tracker",
    price: 12500,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1669480380743-f76990b9bc44?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 7,
    name: "Portable Power Bank 20000mAh",
    price: 2800,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1706275399492-75766c95611a?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 8,
    name: "4K Action Camera",
    price: 14999,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1641671668696-f5061907290f?q=80&w=866&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  // Furniture
  {
    id: 9,
    name: "Modern Scandinavian Sofa",
    price: 45000,
    category: "Furniture",
    image:
      "https://images.unsplash.com/photo-1698936061086-2bf99c7b9fc5?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 10,
    name: "Solid Oak Dining Table",
    price: 28000,
    category: "Furniture",
    image:
      "https://images.unsplash.com/photo-1740402065437-4edddd2932bc?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 11,
    name: "Ergonomic Office Chair",
    price: 17500,
    category: "Furniture",
    image:
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 12,
    name: "Minimalist Bookshelf",
    price: 9500,
    category: "Furniture",
    image:
      "https://images.unsplash.com/photo-1720007292383-c8516d467bd0?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  // Accessories
  {
    id: 13,
    name: "Leather Messenger Bag",
    price: 7500,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 14,
    name: "Classic Aviator Sunglasses",
    price: 4200,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 15,
    name: "Stainless Steel Chronograph Watch",
    price: 18500,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1622434641406-a158123450f9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 16,
    name: "Cashmere Scarf",
    price: 3800,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  },
  // Beauty Products
  {
    id: 17,
    name: "Organic Face Serum",
    price: 2400,
    category: "Beauty",
    image:
      "https://plus.unsplash.com/premium_photo-1661696510702-ffc96ecf6b52?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 18,
    name: "Vitamin C Clay Mask",
    price: 1650,
    category: "Beauty",
    image:
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 19,
    name: "Luxury Beard Oil",
    price: 1800,
    category: "Beauty",
    image:
      "https://images.unsplash.com/photo-1671777784658-9d1b66c34a07?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 20,
    name: "Handcrafted Bar Soap",
    price: 750,
    category: "Beauty",
    image:
      "https://plus.unsplash.com/premium_photo-1684471006752-51c016b7b51c?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

// --- Components ---

const Navbar = ({ page, setPage, cartItemCount }) => {
  const links = ["Home", "Products", "About", "Contact"];
  return (
    <header className="app-header">
      <div className="container">
        <nav className="navbar">
          <a href="#" onClick={() => setPage("Home")} className="logo">
            OpenCart
          </a>
          <div className="nav-right-group">
            <ul className="nav-links">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    onClick={() => setPage(link)}
                    className={`nav-link ${page === link ? "active" : ""}`}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#"
              onClick={() => setPage("Login")}
              className={`nav-link ${page === "Login" ? "active" : ""}`}
            >
              Login
            </a>
            <a
              href="#"
              onClick={() => setPage("Cart")}
              className="nav-link cart-icon"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              {cartItemCount > 0 && (
                <span className="cart-badge">{cartItemCount}</span>
              )}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

const HomePage = ({ setPage, onAddToCart }) => (
  <div>
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">New Season Arrivals</h1>
        <div className="marquee-container">
          <p className="marquee-text">
            Be the first to explore our latest arrivals
          </p>
        </div>
        <a href="#" onClick={() => setPage("Products")} className="hero-button">
          Shop Collection
        </a>
      </div>
    </section>
    <section className="products-section">
      <div className="container">
        <h2 className="section-title">Featured Products</h2>
        <div className="product-grid">
          {products.slice(0, 8).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  </div>
);

const ProductCard = ({ product, onAddToCart }) => (
  <div className="product-card">
    <div className="product-image-container">
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src =
            "https://placehold.co/400x400/f1f5f9/64748b?text=Image+Error";
        }}
      />
    </div>
    <div className="product-info">
      <h3 className="product-name">{product.name}</h3>
      <p className="product-price">₹{product.price.toLocaleString("en-IN")}</p>
      <button onClick={() => onAddToCart(product)} className="add-to-cart-btn">
        Add to Cart
      </button>
    </div>
  </div>
);

const ProductsPage = ({ onAddToCart }) => {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts = useMemo(() => {
    if (filter === "All") return products;
    return products.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <div className="page-section">
      <div className="container">
        <h2 className="section-title">Our Products</h2>
        <div className="filters">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`filter-btn ${filter === category ? "active" : ""}`}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const CartPage = ({ cart, updateQuantity, removeFromCart }) => {
  const subtotal = useMemo(() => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cart]);

  const shippingCost = 50;
  const totalAmount = subtotal + shippingCost;

  return (
    <div className="page-section">
      <div className="container">
        <h2 className="section-title">Your Cart</h2>
        {cart.length === 0 ? (
          <p style={{ textAlign: "center" }}>Your cart is empty.</p>
        ) : (
          <div className="cart-grid">
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-img"
                  />
                  <div className="cart-item-info">
                    <h3 className="cart-item-name">{item.name}</h3>
                    <p className="cart-item-price">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div className="cart-item-actions">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="quantity-btn"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="quantity-btn"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <h3 className="summary-title">Order Summary</h3>
              <div className="summary-line">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="summary-line">
                <span>Shipping Cost</span>
                <span>₹{shippingCost.toLocaleString("en-IN")}</span>
              </div>
              <div className="summary-line summary-total">
                <strong>Total Amount</strong>
                <strong>₹{totalAmount.toLocaleString("en-IN")}</strong>
              </div>
              <button className="checkout-btn">Proceed to Checkout</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const AboutPage = () => (
  <div className="page-section">
    <div
      className="container"
      style={{ maxWidth: "800px", textAlign: "center" }}
    >
      <h2 className="section-title">About OpenCart</h2>
      <p style={{ marginBottom: "1rem", fontSize: "1.1rem" }}>
        At OpenCart, our mission is to make online shopping simple, fast, and
        enjoyable.
      </p>
      <p style={{ color: "var(--dark-gray)" }}>
        This project demonstrates a complete e-commerce flow — from browsing
        products to adding them to the cart and completing checkout — all within
        a modern, responsive interface.
      </p>
    </div>
  </div>
);

const ContactPage = () => (
  <div className="page-section">
    <div className="container">
      <h2 className="section-title">Contact Us</h2>
      <div className="form-container">
        <p
          style={{
            textAlign: "center",
            marginBottom: "1.5rem",
            color: "var(--dark-gray)",
          }}
        >
          Have questions? We'd love to hear from you. Fill out the form below
          and we'll get back to you as soon as possible.
        </p>
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              Name
            </label>
            <input
              type="text"
              id="name"
              className="form-input"
              placeholder="Your Name"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="form-input"
              placeholder="you@example.com"
            />
          </div>
          <div className="form-group">
            <label htmlFor="message" className="form-label">
              Message
            </label>
            <textarea
              id="message"
              rows="4"
              className="form-input"
              placeholder="Your message..."
            ></textarea>
          </div>
          <button type="submit" className="form-button">
            Send Message
          </button>
        </form>
      </div>
    </div>
  </div>
);

const LoginPage = () => (
  <div className="page-section">
    <div className="container">
      <h2 className="section-title">Login / Sign Up</h2>
      <div className="form-container">
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label htmlFor="email-login" className="form-label">
              Email Address
            </label>
            <input
              type="email"
              id="email-login"
              className="form-input"
              placeholder="you@example.com"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password-login" className="form-label">
              Password
            </label>
            <input
              type="password"
              id="password-login"
              className="form-input"
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="form-button">
            Login
          </button>
        </form>
      </div>
    </div>
  </div>
);

const Footer = () => (
  <footer className="app-footer">
    <div className="container">
      <div className="footer-links">
        <a href="#">Privacy Policy</a> |<a href="#">Terms of Service</a>
      </div>
      <p>&copy; 2025 OpenCart. All rights reserved.</p>
    </div>
  </footer>
);

const Notification = ({ message, show }) => {
  return <div className={`notification ${show ? "show" : ""}`}>{message}</div>;
};

// --- Main App Component ---
export default function App() {
  const [page, setPage] = useState("Home");
  const [cart, setCart] = useState([]);
  const [notification, setNotification] = useState("");
  const [showNotification, setShowNotification] = useState(false);

  const cartItemCount = useMemo(() => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  }, [cart]);

  const displayNotification = (message) => {
    setNotification(message);
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 3000); // Hide after 3 seconds
  };

  const handleAddToCart = (productToAdd) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === productToAdd.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === productToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...productToAdd, quantity: 1 }];
    });
    displayNotification(`${productToAdd.name} added to cart!`);
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
    } else {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const renderPage = () => {
    switch (page) {
      case "Home":
        return <HomePage setPage={setPage} onAddToCart={handleAddToCart} />;
      case "Products":
        return <ProductsPage onAddToCart={handleAddToCart} />;
      case "Cart":
        return <CartPage cart={cart} updateQuantity={handleUpdateQuantity} />;
      case "About":
        return <AboutPage />;
      case "Contact":
        return <ContactPage />;
      case "Login":
        return <LoginPage />;
      default:
        return <HomePage setPage={setPage} onAddToCart={handleAddToCart} />;
    }
  };

  return (
    <div className="app-wrapper">
      <GlobalStyles />
      <Navbar page={page} setPage={setPage} cartItemCount={cartItemCount} />
      <main className="main-content">{renderPage()}</main>
      <Footer />
      <Notification message={notification} show={showNotification} />
    </div>
  );
}
