import { useState } from "react";

function Signup({ goBack, onSignup }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("⚠️ Please fill in all fields.");
      return;
    }

    alert("🎉 Account Created Successfully!\n\nWelcome to NY BEAUTY 💄💗");

    if (onSignup) {
      onSignup();
    }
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
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "white",
          padding: "35px",
          borderRadius: "18px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#ff5c8a",
            marginBottom: "8px",
          }}
        >
          💄 NY BEAUTY
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#777",
            marginBottom: "30px",
          }}
        >
          Create your account 💗
        </p>

        <form onSubmit={handleSignup}>
          <label>👤 Full Name</label>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            style={{
              width: "100%",
              padding: "14px",
              marginTop: "8px",
              marginBottom: "20px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              boxSizing: "border-box",
            }}
          />

          <label>📧 Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            style={{
              width: "100%",
              padding: "14px",
              marginTop: "8px",
              marginBottom: "20px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              boxSizing: "border-box",
            }}
          />

          <label>🔐 Password</label>

          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            style={{
              width: "100%",
              padding: "14px",
              marginTop: "8px",
              marginBottom: "25px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              boxSizing: "border-box",
            }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "14px",
              background: "#ff5c8a",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "bold",
            }}
          >
            ✨ Create Account
          </button>
        </form>

        <button
          onClick={goBack}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            background: "white",
            color: "#ff5c8a",
            border: "1px solid #ff5c8a",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "15px",
          }}
        >
          ← Back
        </button>
      </div>
    </div>
  );
}

export default Signup;