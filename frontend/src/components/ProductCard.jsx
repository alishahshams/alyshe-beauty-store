import { useState } from "react";

function ProductCard({
  product,
  onAddToCart,
  onBuyNow,
  onWishlistChange,
}) {
  const hasImageShades =
    product.shades &&
    product.shades.length > 0 &&
    typeof product.shades[0] === "object";

  const [selectedShade, setSelectedShade] =
    useState(
      hasImageShades
        ? product.shades[0]
        : null
    );

  const [isWishlisted, setIsWishlisted] =
    useState(false);

  const productImage =
    selectedShade?.image ||
    product.image;

  // ADD TO BAG
  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart({
        ...product,
        selectedShade,
      });
    }
  };

  // BUY NOW
  const handleBuyNow = () => {
    if (onBuyNow) {
      onBuyNow({
        ...product,
        selectedShade,
      });
    }
  };

  // WISHLIST
  const handleWishlist = () => {
    const newWishlistState =
      !isWishlisted;

    setIsWishlisted(
      newWishlistState
    );

    if (onWishlistChange) {
      onWishlistChange(
        {
          ...product,
          selectedShade,
        },
        newWishlistState
      );
    }
  };

  return (
    <div className="product-card">

      {/* PRODUCT IMAGE */}
      <div className="product-image">

        <img
          src={productImage}
          alt={product.name}
        />

        {/* WISHLIST BUTTON */}
        <button
          className={`wishlist-icon ${
            isWishlisted
              ? "wishlisted"
              : ""
          }`}
          onClick={handleWishlist}
          aria-label={
            isWishlisted
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
        >
          {isWishlisted
            ? "♥"
            : "♡"}
        </button>

      </div>

      {/* PRODUCT INFORMATION */}
      <div className="product-info">

        <p className="product-type">
          {product.type}
        </p>

        <h3>
          {product.name}
        </h3>

        <p className="product-price">
          ₨
          {product.price.toLocaleString(
            "en-PK"
          )}
        </p>

        {/* SHADES / OPTIONS */}
        {product.shades &&
          product.shades.length > 0 && (
            <div className="shade-section">

              <label>
                Choose your option:
              </label>

              <select
                value={
                  hasImageShades
                    ? selectedShade?.name
                    : product.shades[0]
                }
                onChange={(event) => {

                  if (hasImageShades) {

                    const selected =
                      product.shades.find(
                        (shade) =>
                          shade.name ===
                          event.target.value
                      );

                    setSelectedShade(
                      selected
                    );
                  }

                }}
              >

                {product.shades.map(
                  (shade) => (

                    <option
                      key={
                        hasImageShades
                          ? shade.name
                          : shade
                      }
                      value={
                        hasImageShades
                          ? shade.name
                          : shade
                      }
                    >
                      {hasImageShades
                        ? shade.name
                        : shade}
                    </option>

                  )
                )}

              </select>

            </div>
          )}

        {/* PRODUCT BUTTONS */}
        <div className="product-buttons">

          <button
            className="add-to-cart"
            onClick={handleAddToCart}
          >
            ADD TO BAG
          </button>

          <button
            className="buy-now"
            onClick={handleBuyNow}
          >
            BUY NOW
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;