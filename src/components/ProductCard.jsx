function ProductCard({
  image,
  name,
  price,
  rating,
  product,
  addToCart,
  addToWishlist,
  paymentPage,
  openDetails,
}) {
  return (
    <div className="professional-product-card">

      {/* PRODUCT IMAGE */}
      <div className="professional-product-image">

        <img
          src={image}
          alt={name}
        />

        {/* DISCOUNT BADGE */}
        <span className="product-discount">
          20% OFF
        </span>

        {/* WISHLIST */}
        <button
          className="product-heart"
          onClick={addToWishlist}
          title="Add to wishlist"
        >
          ♡
        </button>

      </div>


      {/* PRODUCT DETAILS */}
      <div className="professional-product-info">

        <span className="product-category">
          {product?.category || "BEAUTY"}
        </span>

        <h2>{name}</h2>


        {/* RATING */}
        <div className="professional-rating">
          <span>★</span>

          {rating || "4.8"}

          <small>
            • Premium Beauty
          </small>
        </div>


        {/* PRICE */}
        <div className="professional-price">

          <strong>
            ₹
            {Number(price || 0).toLocaleString(
              "en-IN"
            )}
          </strong>

          <del>
            ₹
            {Math.round(
              Number(price || 0) * 1.25
            ).toLocaleString("en-IN")}
          </del>

          <span>
            20% OFF
          </span>

        </div>


        {/* ACTION BUTTONS */}
        <div className="professional-product-buttons">

          <button
            className="professional-cart-btn"
            onClick={addToCart}
          >
            🛒 Add to Cart
          </button>


          <button
            className="professional-buy-btn"
            onClick={paymentPage}
          >
            ⚡ Buy Now
          </button>


          <button
            className="professional-details-btn"
            onClick={openDetails}
          >
            View Details →
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;