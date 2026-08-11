function Product(props) {
  return (
    <div className="product">

      {/* 🏷️ Discount Badge */}
      {props.discount && (
        <div className="product-discount">
          🔥 {props.discount}% OFF
        </div>
      )}

      {/* 🖼️ Product Image */}
      <div className="product-image-wrapper">
        <img
          src={props.image}
          alt={props.name}
          className="product-image"
        />
      </div>

      {/* 💄 Product Name */}
      <h2 className="product-name">
        {props.name}
      </h2>

      {/* ⭐ Rating */}
      {props.rating && (
        <div className="product-rating">
          ⭐ {props.rating}
        </div>
      )}

      {/* 💰 Prices */}
      <div className="product-price">

        {props.originalPrice && (
          <span className="original-price">
            ₹{props.originalPrice}
          </span>
        )}

        <span className="sale-price">
          ₹{props.price}
        </span>

      </div>

      {/* 🛒 Add To Cart */}
      {props.addToCart && (
        <button
          className="cart-btn"
          onClick={() => props.addToCart(props.product || props)}
        >
          🛒 Add to Cart
        </button>
      )}

      {/* 💗 Wishlist */}
      {props.addToWishlist && (
        <button
          className="wish-btn"
          onClick={() =>
            props.addToWishlist(props.product || props)
          }
        >
          💗 Wishlist
        </button>
      )}

      {/* 👁️ View Details */}
      {props.openDetails && (
        <button
          className="buy-btn"
          onClick={() =>
            props.openDetails(props.product || props)
          }
        >
          👁️ View Details
        </button>
      )}

    </div>
  );
}

export default Product;