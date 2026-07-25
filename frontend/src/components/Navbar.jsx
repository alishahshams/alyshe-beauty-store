function Navbar({
  cartCount,
  wishlistCount,
  onCartClick,
  onWishlistClick,
  onSearchClick,
}) {
  return (
    <header className="navbar">

      {/* LOGO */}
      <div className="navbar-logo">
        ALYSHÉ
      </div>

      {/* NAVIGATION */}
      <nav className="navbar-links">
        <a href="#home">HOME</a>
        <a href="#shop">SHOP</a>
        <a href="#about">ABOUT</a>
        <a href="#contact">CONTACT</a>
      </nav>

      {/* ACTIONS */}
      <div className="navbar-actions">

        {/* SEARCH */}
        <button
          onClick={onSearchClick}
          aria-label="Search"
          title="Search"
          className="icon-button"
        >
          ⌕
        </button>

        {/* WISHLIST */}
        <button
          onClick={onWishlistClick}
          aria-label="Wishlist"
          title="Wishlist"
          className="icon-button"
        >
          ♡

          {wishlistCount > 0 && (
            <span className="wishlist-count">
              {wishlistCount}
            </span>
          )}
        </button>

        {/* SHOPPING BAG */}
        <button
          onClick={onCartClick}
          aria-label="Shopping bag"
          title="Shopping bag"
          className="icon-button"
        >
          🛍️

          {cartCount > 0 && (
            <span className="cart-count">
              {cartCount}
            </span>
          )}
        </button>

      </div>

    </header>
  );
}

export default Navbar;