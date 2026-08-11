function Login({ goBack, onLogin, goToSignup }) {
  const handleLogin = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    if (!email || !password) {
      alert("⚠️ Please enter email and password.");
      return;
    }

    if (!email.includes("@")) {
      alert("⚠️ Please enter a valid email.");
      return;
    }

    alert("🎉 Login Successful!");

    onLogin();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fff0f5",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "white",
          padding: "35px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#ff5c8a",
          }}
        >
          💄 NY BEAUTY
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#777",
          }}
        >
          Welcome back! 💕
        </p>

        <form onSubmit={handleLogin}>
          <label>📧 Email</label>

          <input
            name="email"
            type="email"
            placeholder="Enter your email"
            style={{
              width: "100%",
              padding: "13px",
              marginTop: "8px",
              marginBottom: "20px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              boxSizing: "border-box",
            }}
          />

          <label>🔒 Password</label>

          <input
            name="password"
            type="password"
            placeholder="Enter your password"
            style={{
              width: "100%",
              padding: "13px",
              marginTop: "8px",
              marginBottom: "20px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              boxSizing: "border-box",
            }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "13px",
              background: "#ff5c8a",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "bold",
            }}
          >
            🔐 Login
          </button>
        </form>

        {/* CREATE ACCOUNT */}

        <button
          onClick={goToSignup}
          style={{
            width: "100%",
            marginTop: "20px",
            padding: "10px",
            border: "none",
            background: "transparent",
            color: "#ff5c8a",
            cursor: "pointer",
            fontSize: "15px",
            fontWeight: "bold",
          }}
        >
          ✨ Don't have an account? Create Account
        </button>

        {/* BACK */}

        <button
          onClick={goBack}
          style={{
            width: "100%",
            marginTop: "10px",
            padding: "12px",
            background: "white",
            color: "#ff5c8a",
            border: "1px solid #ff5c8a",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
}

export default Login;