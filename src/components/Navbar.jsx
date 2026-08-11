function Navbar({
  cart,
  wishlist,
  search,
  setSearch,
  darkMode,
  setDarkMode,
  loginPage,
}) {
  return (
    <nav className="navbar">

      {/* LOGO */}
      <div className="navbar-logo">
        <span className="logo-icon">💗</span>

        <div>
          <h1>NY BEAUTY</h1>
          <small>BEAUTY • CARE • STYLE</small>
        </div>
      </div>


      {/* SEARCH */}
      <div className="navbar-search">
        <span>🔍</span>

        <input
          type="text"
          placeholder="Search beauty products..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        {search && (
          <button
            className="clear-search"
            onClick={() => setSearch("")}
          >
            ×
          </button>
        )}
      </div>


      {/* NAV ACTIONS */}
      <div className="navbar-actions">

        {/* LOGIN */}
        <button
          className="nav-action login-button"
          onClick={loginPage}
        >
          👤
          <span>Login</span>
        </button>


        {/* DARK MODE */}
        <button
          className="nav-action theme-button"
          onClick={() =>
            setDarkMode(!darkMode)
          }
        >
          {darkMode ? "☀️" : "🌙"}

          <span>
            {darkMode ? "Light" : "Dark"}
          </span>
        </button>


        {/* WISHLIST */}
        <div className="nav-icon-wrapper">
          <span className="nav-icon">
            ♡
          </span>

          {wishlist > 0 && (
            <span className="nav-count">
              {wishlist}
            </span>
          )}
        </div>


        {/* CART */}
        <div className="nav-icon-wrapper">
          <span className="nav-icon">
            🛒
          </span>

          {cart > 0 && (
            <span className="nav-count">
              {cart}
            </span>
          )}
        </div>

      </div>

    </nav>
  );
}

export default Navbar;