function Cart({
  cartItems,
  goBack,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  checkout,
}) {
  const total = cartItems.reduce(
    (sum, item) =>
      sum +
      Number(item.price || 0) *
        (item.quantity || 1),
    0
  );

  const delivery =
    total >= 999 || total === 0 ? 0 : 49;

  const finalTotal = total + delivery;

  return (
    <div className="professional-cart-page">

      {/* HEADER */}
      <div className="cart-header">

        <button
          className="cart-back-btn"
          onClick={goBack}
        >
          ← Continue Shopping
        </button>

        <div>
          <span className="cart-small-title">
            YOUR SHOPPING BAG
          </span>

          <h1>
            🛍️ My Cart
          </h1>

          <p>
            {cartItems.length}{" "}
            {cartItems.length === 1
              ? "item"
              : "items"}{" "}
            in your bag
          </p>
        </div>

      </div>


      {/* MAIN */}
      <div className="cart-layout">

        {/* CART ITEMS */}
        <div className="cart-items-section">

          {cartItems.map((item) => {

            const itemQuantity =
              item.quantity || 1;

            const itemTotal =
              Number(item.price || 0) *
              itemQuantity;

            return (
              <div
                className="professional-cart-item"
                key={item.id}
              >

                {/* IMAGE */}
                <div className="cart-item-image-box">

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                </div>


                {/* DETAILS */}
                <div className="cart-item-details">

                  <span className="cart-item-category">
                    {item.category || "BEAUTY"}
                  </span>

                  <h2>
                    {item.name}
                  </h2>

                  <div className="cart-rating">
                    ⭐ {item.rating || "4.8"}
                  </div>

                  <div className="cart-price-row">

                    <strong>
                      ₹
                      {Number(
                        item.price || 0
                      ).toLocaleString("en-IN")}
                    </strong>

                    <del>
                      ₹
                      {Math.round(
                        Number(item.price || 0) *
                          1.25
                      ).toLocaleString("en-IN")}
                    </del>

                    <span>
                      20% OFF
                    </span>

                  </div>


                  {/* QUANTITY */}
                  <div className="cart-quantity-area">

                    <span>
                      Quantity
                    </span>

                    <div className="cart-quantity">

                      <button
                        onClick={() =>
                          decreaseQuantity(
                            item.id
                          )
                        }
                      >
                        −
                      </button>

                      <strong>
                        {itemQuantity}
                      </strong>

                      <button
                        onClick={() =>
                          increaseQuantity(
                            item.id
                          )
                        }
                      >
                        +
                      </button>

                    </div>

                  </div>


                  {/* ITEM TOTAL */}
                  <div className="cart-item-bottom">

                    <strong>
                      ₹
                      {itemTotal.toLocaleString(
                        "en-IN"
                      )}
                    </strong>

                    <button
                      className="cart-remove-btn"
                      onClick={() =>
                        removeFromCart(
                          item.id
                        )
                      }
                    >
                      🗑️ Remove
                    </button>

                  </div>

                </div>

              </div>
            );
          })}


          {/* FREE DELIVERY MESSAGE */}
          <div className="cart-delivery-banner">

            <span>
              🚚
            </span>

            <div>
              <strong>
                {total >= 999
                  ? "Congratulations! You got FREE delivery 🎉"
                  : `Add ₹${Math.max(
                      0,
                      999 - total
                    ).toLocaleString(
                      "en-IN"
                    )} more for FREE delivery`}
              </strong>

              <p>
                Free delivery on orders above ₹999
              </p>
            </div>

          </div>

        </div>


        {/* ORDER SUMMARY */}
        <aside className="cart-summary">

          <h2>
            Order Summary
          </h2>

          <div className="summary-line">
            <span>
              Subtotal
            </span>

            <strong>
              ₹
              {total.toLocaleString(
                "en-IN"
              )}
            </strong>
          </div>


          <div className="summary-line">
            <span>
              Delivery
            </span>

            <strong
              className={
                delivery === 0
                  ? "free-text"
                  : ""
              }
            >
              {delivery === 0
                ? "FREE"
                : `₹${delivery}`}
            </strong>
          </div>


          <div className="summary-divider" />


          <div className="summary-total">

            <span>
              Total
            </span>

            <strong>
              ₹
              {finalTotal.toLocaleString(
                "en-IN"
              )}
            </strong>

          </div>


          {/* OFFER */}
          <div className="cart-offer-box">

            <span>
              🎁
            </span>

            <div>
              <strong>
                Beauty Special Offer
              </strong>

              <p>
                Enjoy exclusive deals on your
                favourite products.
              </p>
            </div>

          </div>


          {/* CHECKOUT */}
          <button
            className="cart-checkout-btn"
            onClick={checkout}
          >
            Proceed to Checkout
            <span>
              →
            </span>
          </button>


          <p className="secure-checkout">
            🔒 Secure & safe checkout
          </p>

        </aside>

      </div>

    </div>
  );
}

export default Cart;