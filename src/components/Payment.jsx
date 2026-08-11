function Payment({ total, goBack, placeOrder }) {
  const handlePayment = (method) => {
    if (method === "Cash on Delivery") {
      alert(
        "💵 Cash on Delivery selected!\n\nOrder placed successfully! 🎉"
      );

      placeOrder();
      return;
    }

    alert(
      `💳 ${method} selected!\n\nPayment successful! 🎉`
    );

    placeOrder();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px 20px",
        background: "#fff0f5",
        boxSizing: "border-box",
      }}
    >
      {/* Back to Cart */}
      <button
        onClick={goBack}
        style={{
          padding: "12px 22px",
          border: "none",
          borderRadius: "25px",
          background: "#ff5c8a",
          color: "white",
          cursor: "pointer",
          fontSize: "16px",
          marginBottom: "25px",
        }}
      >
        ← Back to Cart
      </button>

      {/* Payment Box */}
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          background: "white",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
        }}
      >
        {/* Heading */}
        <h1
          style={{
            textAlign: "center",
            color: "#ff5c8a",
            marginBottom: "20px",
          }}
        >
          💳 NY BEAUTY Payment
        </h1>

        <hr />

        {/* Order Total */}
        <div
          style={{
            marginTop: "20px",
            padding: "18px",
            background: "#fff5f8",
            borderRadius: "12px",
          }}
        >
          <h2
            style={{
              margin: 0,
              color: "#333",
            }}
          >
            🛍️ Order Total: ₹{total}
          </h2>
        </div>

        <p
          style={{
            marginTop: "25px",
            fontSize: "16px",
            color: "#555",
          }}
        >
          Choose your preferred payment method:
        </p>

        {/* Credit / Debit Card */}
        <button
          onClick={() =>
            handlePayment("Credit / Debit Card")
          }
          style={{
            width: "100%",
            padding: "16px",
            marginTop: "15px",
            border: "1px solid #ddd",
            borderRadius: "12px",
            background: "white",
            cursor: "pointer",
            fontSize: "16px",
            textAlign: "left",
          }}
        >
          💳 Credit / Debit Card
        </button>

        {/* UPI */}
        <button
          onClick={() => handlePayment("UPI")}
          style={{
            width: "100%",
            padding: "16px",
            marginTop: "15px",
            border: "1px solid #ddd",
            borderRadius: "12px",
            background: "white",
            cursor: "pointer",
            fontSize: "16px",
            textAlign: "left",
          }}
        >
          📱 UPI
        </button>

        {/* Cash on Delivery */}
        <button
          onClick={() =>
            handlePayment("Cash on Delivery")
          }
          style={{
            width: "100%",
            padding: "16px",
            marginTop: "15px",
            border: "1px solid #ddd",
            borderRadius: "12px",
            background: "white",
            cursor: "pointer",
            fontSize: "16px",
            textAlign: "left",
          }}
        >
          💵 Cash on Delivery
        </button>

        {/* Secure Payment */}
        <div
          style={{
            marginTop: "30px",
            padding: "18px",
            background: "#fff5f8",
            borderRadius: "12px",
          }}
        >
          <h3
            style={{
              color: "#ff5c8a",
              marginBottom: "8px",
            }}
          >
            🔒 Secure Payment
          </h3>

          <p
            style={{
              margin: 0,
              color: "#666",
            }}
          >
            Your payment information is completely secure.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Payment;