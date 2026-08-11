function Hero() {
  return (
    <section className="hero">

      {/* =========================
          HERO CONTENT
      ========================= */}
      <div className="hero-content">

        <span className="offer-badge">
          🔥 FLAT 50% OFF
        </span>

        <h1>
          Discover Your{" "}
          <span className="highlight">
            Beauty
          </span>
          <br />
          With Premium Products
        </h1>

        <p>
          Explore premium makeup, skincare,
          haircare, perfumes, bodycare and
          nailcare from your favourite beauty
          brands.
        </p>

        <div className="hero-buttons">

          <button
            className="shop-btn"
            onClick={() => {
              document
                .querySelector(".products")
                ?.scrollIntoView({
                  behavior: "smooth",
                });
            }}
          >
            🛍️ Shop Now
          </button>

          <button
            className="offer-btn"
            onClick={() => {
              document
                .querySelector(".products")
                ?.scrollIntoView({
                  behavior: "smooth",
                });
            }}
          >
            🎁 View Offers
          </button>

        </div>

        {/* TRUST INFORMATION */}
        <div className="hero-trust">

          <div>
            <strong>✨ 100%</strong>
            <span>Original Products</span>
          </div>

          <div>
            <strong>🚚 Fast</strong>
            <span>Delivery</span>
          </div>

          <div>
            <strong>🔒 Secure</strong>
            <span>Payment</span>
          </div>

        </div>

      </div>


      {/* =========================
          HERO IMAGE
      ========================= */}
      <div className="hero-image">

        <img
          src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85"
          alt="NY Beauty Makeup Collection"
        />

        {/* FLOATING OFFER CARD */}
        <div className="hero-floating-card">

          <span>💗</span>

          <div>
            <strong>Beauty Essentials</strong>
            <small>
              Shop your favourites
            </small>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;