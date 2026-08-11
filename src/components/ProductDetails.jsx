import { useState } from "react";

function ProductDetails({ product, goBack }) {
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return null;
  }

  const increaseQuantity = () => {
    setQuantity((q) => q + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((q) => Math.max(1, q - 1));
  };

  const totalPrice =
    Number(product.price || 0) * quantity;

  return (
    <div className="product-details-page">

      {/* BACK BUTTON */}
      <button
        className="details-back-btn"
        onClick={goBack}
      >
        ← Back to Products
      </button>


      {/* MAIN PRODUCT */}
      <div className="details-container">

        {/* IMAGE SECTION */}
        <div className="details-image-section">

          <div className="details-badge">
            20% OFF
          </div>

          <img
            src={product.image}
            alt={product.name}
            className="details-main-image"
          />

        </div>


        {/* INFORMATION SECTION */}
        <div className="details-info">

          <span className="details-category">
            {product.category || "BEAUTY"}
          </span>


          <h1>
            {product.name}
          </h1>


          {/* RATING */}
          <div className="details-rating">
            <span>★</span>

            {product.rating || "4.8"}

            <small>
              • 1,250+ ratings
            </small>
          </div>


          <div className="details-line" />


          {/* PRICE */}
          <div className="details-price">

            <strong>
              ₹
              {Number(
                product.price || 0
              ).toLocaleString("en-IN")}
            </strong>

            <del>
              ₹
              {Math.round(
                Number(product.price || 0) *
                  1.25
              ).toLocaleString("en-IN")}
            </del>

            <span>
              20% OFF
            </span>

          </div>


          <p className="details-tax">
            Inclusive of all taxes
          </p>


          {/* OFFER */}
          <div className="details-offer">

            <div className="offer-icon">
              🎁
            </div>

            <div>
              <strong>
                Special Beauty Offer
              </strong>

              <p>
                Get amazing deals on your
                favourite beauty products.
              </p>
            </div>

          </div>


          {/* QUANTITY */}
          <div className="details-quantity-section">

            <h3>
              Quantity
            </h3>

            <div className="details-quantity">

              <button
                onClick={decreaseQuantity}
              >
                −
              </button>

              <strong>
                {quantity}
              </strong>

              <button
                onClick={increaseQuantity}
              >
                +
              </button>

            </div>

          </div>


          {/* TOTAL */}
          <div className="details-total">

            <span>
              Total
            </span>

            <strong>
              ₹
              {totalPrice.toLocaleString(
                "en-IN"
              )}
            </strong>

          </div>


          {/* ACTION BUTTONS */}
          <div className="details-buttons">

            <button
              className="details-add-cart"
              onClick={() =>
                alert(
                  `🛒 ${quantity} × ${product.name} added to cart!`
                )
              }
            >
              🛒 Add to Cart
            </button>


            <button
              className="details-buy-now"
              onClick={() =>
                alert(
                  `⚡ Buy Now selected for ${product.name}!`
                )
              }
            >
              ⚡ Buy Now
            </button>

          </div>


          {/* FEATURES */}
          <div className="details-features">

            <div className="details-feature">
              🚚
              <div>
                <strong>
                  Free Delivery
                </strong>

                <p>
                  On orders above ₹999
                </p>
              </div>
            </div>


            <div className="details-feature">
              🔒
              <div>
                <strong>
                  Secure Payment
                </strong>

                <p>
                  100% secure checkout
                </p>
              </div>
            </div>


            <div className="details-feature">
              💯
              <div>
                <strong>
                  Genuine Product
                </strong>

                <p>
                  Authentic beauty products
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>


      {/* PRODUCT DESCRIPTION */}
      <section className="details-description">

        <h2>
          About This Product
        </h2>

        <p>
          Discover premium beauty with{" "}
          <strong>{product.name}</strong>.
          Designed to elevate your everyday
          beauty routine with quality,
          comfort and confidence.
        </p>


        <div className="description-grid">

          <div>
            <span>✨</span>
            <strong>Premium Quality</strong>
            <p>
              Carefully selected beauty
              essentials.
            </p>
          </div>

          <div>
            <span>🌸</span>
            <strong>Beauty Care</strong>
            <p>
              Perfect for your daily routine.
            </p>
          </div>

          <div>
            <span>💗</span>
            <strong>Customer Favourite</strong>
            <p>
              Loved by beauty enthusiasts.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default ProductDetails;