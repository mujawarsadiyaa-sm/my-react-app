function Wishlist({
  wishlistItems,
  goBack,
  addToCart,
  removeFromWishlist,
}) {
  return (
    <div className="professional-wishlist-page">

      {/* HEADER */}
      <div className="wishlist-header">

        <button
          className="wishlist-back-btn"
          onClick={goBack}
        >
          ← Continue Shopping
        </button>

        <div className="wishlist-title">
          <span>YOUR FAVOURITES</span>

          <h1>
            💗 My Wishlist
          </h1>

          <p>
            {wishlistItems.length}{" "}
            {wishlistItems.length === 1
              ? "product"
              : "products"}{" "}
            saved for later
          </p>
        </div>

      </div>


      {/* PRODUCTS */}
      <div className="wishlist-products">

        {wishlistItems.map((product) => (

          <div
            className="professional-wishlist-card"
            key={product.id}
          >

            {/* IMAGE */}
            <div className="wishlist-image-box">

              <img
                src={product.image}
                alt={product.name}
              />

              <span className="wishlist-discount">
                20% OFF
              </span>

              <button
                className="wishlist-remove-heart"
                onClick={() =>
                  removeFromWishlist(
                    product.id
                  )
                }
                title="Remove from wishlist"
              >
                ♥
              </button>

            </div>


            {/* DETAILS */}
            <div className="wishlist-info">

              <span className="wishlist-category">
                {product.category ||
                  "BEAUTY"}
              </span>

              <h2>
                {product.name}
              </h2>


              {/* RATING */}
              <div className="wishlist-rating">
                ⭐{" "}
                {product.rating || "4.8"}
                <small>
                  • Loved by customers
                </small>
              </div>


              {/* PRICE */}
              <div className="wishlist-price">

                <strong>
                  ₹
                  {Number(
                    product.price || 0
                  ).toLocaleString(
                    "en-IN"
                  )}
                </strong>

                <del>
                  ₹
                  {Math.round(
                    Number(
                      product.price || 0
                    ) * 1.25
                  ).toLocaleString(
                    "en-IN"
                  )}
                </del>

                <span>
                  20% OFF
                </span>

              </div>


              {/* BUTTONS */}
              <div className="wishlist-actions">

                <button
                  className="wishlist-cart-btn"
                  onClick={() =>
                    addToCart(product)
                  }
                >
                  🛒 Add to Cart
                </button>

                <button
                  className="wishlist-remove-btn"
                  onClick={() =>
                    removeFromWishlist(
                      product.id
                    )
                  }
                >
                  Remove
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>


      {/* BOTTOM MESSAGE */}
      <div className="wishlist-bottom-message">

        <div className="wishlist-message-icon">
          💗
        </div>

        <div>
          <h3>
            Your beauty favourites are waiting!
          </h3>

          <p>
            Add your favourite products to
            your cart whenever you're ready.
          </p>
        </div>

      </div>

    </div>
  );
}

export default Wishlist;