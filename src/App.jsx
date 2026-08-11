import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import Wishlist from "./components/Wishlist";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Payment from "./components/Payment";

import products from "./data/products";

function App() {
  // ================================
  // STATES
  // ================================

  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);

  const [darkMode, setDarkMode] = useState(false);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [selectedProduct, setSelectedProduct] =
    useState(null);

  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  const [quantity, setQuantity] = useState(1);

  // ================================
  // CART COUNT
  // ================================

  const cart = cartItems.reduce(
    (total, item) =>
      total + (item.quantity || 1),
    0
  );

  // ================================
  // WISHLIST COUNT
  // ================================

  const wishlist = wishlistItems.length;

  // ================================
  // ADD TO CART
  // ================================

  const addToCart = (product) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity:
                  (item.quantity || 1) + 1,
              }
            : item
        );
      }

      return [
        ...currentItems,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  };

  // ================================
  // REMOVE FROM CART
  // ================================

  const removeFromCart = (id) => {
    setCartItems((currentItems) =>
      currentItems.filter(
        (item) => item.id !== id
      )
    );
  };

  // ================================
  // INCREASE QUANTITY
  // ================================

  const increaseQuantity = (id) => {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                (item.quantity || 1) + 1,
            }
          : item
      )
    );
  };

  // ================================
  // DECREASE QUANTITY
  // ================================

  const decreaseQuantity = (id) => {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity:
                  (item.quantity || 1) - 1,
              }
            : item
        )
        .filter(
          (item) =>
            (item.quantity || 0) > 0
        )
    );
  };

  // ================================
  // WISHLIST
  // ================================

  const addToWishlist = (product) => {
    setWishlistItems((currentItems) => {
      const exists = currentItems.some(
        (item) => item.id === product.id
      );

      if (exists) {
        return currentItems;
      }

      return [
        ...currentItems,
        product,
      ];
    });
  };

  const removeFromWishlist = (id) => {
    setWishlistItems((currentItems) =>
      currentItems.filter(
        (item) => item.id !== id
      )
    );
  };

  const addWishlistItemToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  // ================================
  // LOGIN
  // ================================

  const loginPage = () => {
    setShowLogin(true);
    setShowSignup(false);
  };

  const loginSuccess = () => {
    setShowLogin(false);
    setShowSignup(false);
  };

  // ================================
  // SIGNUP
  // ================================

  const signupPage = () => {
    setShowSignup(true);
    setShowLogin(false);
  };

  const signupSuccess = () => {
    setShowSignup(false);
    setShowLogin(true);
  };

  // ================================
  // PAYMENT
  // ================================

  const paymentPage = () => {
    if (cartItems.length === 0) {
      alert("🛒 Your cart is empty!");
      return;
    }

    setShowPayment(true);
  };

  // ================================
  // PLACE ORDER
  // ================================

  const placeOrder = () => {
    alert(
      "🎉 Order Placed Successfully!\n\n" +
        "Thank you for shopping with NY BEAUTY! 💄💗"
    );

    setCartItems([]);
    setShowPayment(false);
  };

  // ================================
  // CART TOTAL
  // ================================

  const cartTotal = cartItems.reduce(
    (total, item) =>
      total +
      Number(item.price || 0) *
        (item.quantity || 1),
    0
  );

  // ================================
  // SEARCH + CATEGORY FILTER
  // ================================

  const filteredProducts = products.filter(
    (product) => {
      const productName =
        product.name?.toLowerCase() || "";

      const searchText =
        search.toLowerCase().trim();

      const matchesSearch =
        productName.includes(searchText);

      const matchesCategory =
        selectedCategory === "All" ||
        product.category ===
          selectedCategory;

      return (
        matchesSearch &&
        matchesCategory
      );
    }
  );

  // ================================
  // SIGNUP PAGE
  // ================================

  if (showSignup) {
    return (
      <Signup
        goBack={() => {
          setShowSignup(false);
          setShowLogin(true);
        }}
        onSignup={signupSuccess}
      />
    );
  }

  // ================================
  // LOGIN PAGE
  // ================================

  if (showLogin) {
    return (
      <Login
        goBack={() =>
          setShowLogin(false)
        }
        onLogin={loginSuccess}
        goToSignup={signupPage}
      />
    );
  }

  // ================================
  // PAYMENT PAGE
  // ================================

  if (showPayment) {
    return (
      <Payment
        total={cartTotal}
        goBack={() =>
          setShowPayment(false)
        }
        placeOrder={placeOrder}
      />
    );
  }

  // ================================
  // PRODUCT DETAILS
  // ================================

  if (selectedProduct) {
    return (
      <ProductDetails
        product={selectedProduct}
        goBack={() =>
          setSelectedProduct(null)
        }
      />
    );
  }

  // ================================
  // WISHLIST
  // ================================

  if (wishlistItems.length > 0) {
    return (
      <Wishlist
        wishlistItems={wishlistItems}
        goBack={() => {}}
        addToCart={
          addWishlistItemToCart
        }
        removeFromWishlist={
          removeFromWishlist
        }
      />
    );
  }

  // ================================
  // CART
  // ================================

  if (cartItems.length > 0) {
    return (
      <Cart
        cartItems={cartItems}
        goBack={() => {}}
        removeFromCart={
          removeFromCart
        }
        increaseQuantity={
          increaseQuantity
        }
        decreaseQuantity={
          decreaseQuantity
        }
        checkout={paymentPage}
      />
    );
  }

  // ================================
  // HOME PAGE
  // ================================

  return (
    <div
      className={
        darkMode
          ? "dark app"
          : "light app"
      }
    >
      {/* =========================
          NAVBAR
      ========================= */}

      <Navbar
        cart={cart}
        wishlist={wishlist}
        search={search}
        setSearch={setSearch}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        loginPage={loginPage}
      />

      {/* =========================
          HERO
      ========================= */}

      <Hero />

      {/* =========================
          CATEGORIES
      ========================= */}

      <section
        className="category-section"
        id="categories"
      >
        <div className="section-intro">
          <span className="section-label">
            ✨ EXPLORE
          </span>

          <h1 className="heading">
            Shop By Category
          </h1>

          <p>
            Discover everything you need
            for your beauty routine.
          </p>
        </div>

        <div className="categories">
          {/* ALL PRODUCTS */}

          <button
            className={`category-card ${
              selectedCategory === "All"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setSelectedCategory("All")
            }
          >
            <img
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=500&q=80"
              alt="All Products"
            />

            <div className="category-overlay">
              <span>✨</span>

              <h3>
                All Products
              </h3>
            </div>
          </button>

          {/* MAKEUP */}

          <button
            className={`category-card ${
              selectedCategory === "Makeup"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setSelectedCategory(
                "Makeup"
              )
            }
          >
            <img
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=500&q=80"
              alt="Makeup"
            />

            <div className="category-overlay">
              <span>💄</span>

              <h3>
                Makeup
              </h3>
            </div>
          </button>

          {/* SKINCARE */}

          <button
            className={`category-card ${
              selectedCategory ===
              "Skincare"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setSelectedCategory(
                "Skincare"
              )
            }
          >
            <img
              src="https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=500&q=80"
              alt="Skincare"
            />

            <div className="category-overlay">
              <span>🧴</span>

              <h3>
                Skincare
              </h3>
            </div>
          </button>

          {/* HAIRCARE */}

          <button
            className={`category-card ${
              selectedCategory ===
              "Haircare"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setSelectedCategory(
                "Haircare"
              )
            }
          >
            <img
              src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=500&q=80"
              alt="Haircare"
            />

            <div className="category-overlay">
              <span>💇‍♀️</span>

              <h3>
                Haircare
              </h3>
            </div>
          </button>

          {/* PERFUMES */}

          <button
            className={`category-card ${
              selectedCategory ===
              "Perfumes"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setSelectedCategory(
                "Perfumes"
              )
            }
          >
            <img
              src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=500&q=80"
              alt="Perfumes"
            />

            <div className="category-overlay">
              <span>🌸</span>

              <h3>
                Perfumes
              </h3>
            </div>
          </button>

          {/* BODYCARE */}

          <button
            className={`category-card ${
              selectedCategory ===
              "Bodycare"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setSelectedCategory(
                "Bodycare"
              )
            }
          >
            <img
              src="https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=500&q=80"
              alt="Bodycare"
            />

            <div className="category-overlay">
              <span>🛁</span>

              <h3>
                Bodycare
              </h3>
            </div>
          </button>

          {/* NAILCARE */}

          <button
            className={`category-card ${
              selectedCategory ===
              "Nailcare"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setSelectedCategory(
                "Nailcare"
              )
            }
          >
            <img
              src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=500&q=80"
              alt="Nailcare"
            />

            <div className="category-overlay">
              <span>💅</span>

              <h3>
                Nailcare
              </h3>
            </div>
          </button>
        </div>
      </section>

      {/* =========================
          TRENDING PRODUCTS
      ========================= */}

      <section
        className="products-section"
        id="products"
      >
        <div className="section-intro">
          <span className="section-label">
            🔥 TRENDING NOW
          </span>

          <h1 className="heading">
            Trending Products
          </h1>

          <p>
            Your next beauty obsession
            is waiting for you.
          </p>
        </div>

        {/* ACTIVE FILTER */}

        <div className="active-filter">
          <span>
            Showing:
          </span>

          <strong>
            {selectedCategory ===
            "All"
              ? "All Products"
              : selectedCategory}
          </strong>

          {search && (
            <span>
              for "
              <strong>
                {search}
              </strong>
              "
            </span>
          )}

          <span>
            • {filteredProducts.length}{" "}
            products
          </span>
        </div>

        <div className="products">
          {filteredProducts.length ===
          0 ? (
            <div className="empty-products">
              <div className="empty-icon">
                🔍
              </div>

              <h2>
                No products found
              </h2>

              <p>
                Try another search or
                category.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setSelectedCategory(
                    "All"
                  );
                }}
              >
                View All Products
              </button>
            </div>
          ) : (
            filteredProducts.map(
              (product) => (
                <ProductCard
                  key={product.id}
                  image={
                    product.image
                  }
                  name={
                    product.name
                  }
                  price={
                    product.price
                  }

                  /* DISCOUNT DATA */
                  originalPrice={
                    product.originalPrice
                  }
                  discount={
                    product.discount
                  }

                  rating={
                    product.rating
                  }
                  product={
                    product
                  }
                  quantity={
                    quantity
                  }
                  setQuantity={
                    setQuantity
                  }
                  addToCart={() =>
                    addToCart(
                      product
                    )
                  }
                  addToWishlist={() =>
                    addToWishlist(
                      product
                    )
                  }
                  paymentPage={
                    paymentPage
                  }
                  openDetails={() =>
                    setSelectedProduct(
                      product
                    )
                  }
                />
              )
            )
          )}
        </div>
      </section>

      {/* =========================
          WHY CHOOSE US
      ========================= */}

      <section
        className="features-section"
        id="features"
      >
        <div className="section-intro">
          <span className="section-label">
            💗 THE NY BEAUTY PROMISE
          </span>

          <h1 className="heading">
            Why Choose NY BEAUTY?
          </h1>

          <p>
            Beauty shopping made easy,
            safe and delightful.
          </p>
        </div>

        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">
              🚚
            </div>

            <h3>
              Free Delivery
            </h3>

            <p>
              Enjoy free delivery on
              orders above ₹999.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              🔒
            </div>

            <h3>
              Secure Payment
            </h3>

            <p>
              Your transactions are
              protected and secure.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              💯
            </div>

            <h3>
              Original Products
            </h3>

            <p>
              Shop genuine products
              from trusted brands.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              🎁
            </div>

            <h3>
              Best Offers
            </h3>

            <p>
              Discover exciting
              discounts every day.
            </p>
          </div>
        </div>
      </section>

      {/* =========================
          FOOTER
      ========================= */}

      <Footer />
    </div>
  );
}

export default App;