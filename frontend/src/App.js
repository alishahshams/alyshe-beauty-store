import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [checkoutProduct, setCheckoutProduct] = useState(null);
  const [showWishlist, setShowWishlist] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [discountCode, setDiscountCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const products = [
    {
      id: 1,
      name: "ALYSHÉ Foundation",
      type: "MAKEUP",
      price: 2700,
      image: "/image/foundation/beige.png",
      shades: [
        {
          name: "Porcelain",
          image: "/image/foundation/porcelain.png",
        },
        {
          name: "Ivory",
          image: "/image/foundation/ivory.png",
        },
        {
          name: "Beige",
          image: "/image/foundation/beige.png",
        },
      ],
    },

    {
      id: 2,
      name: "Velvet Matte Lipstick",
      type: "MAKEUP",
      price: 150,
      image: "/image/lipstick/nude.png",
      shades: [
        {
          name: "Nude",
          image: "/image/lipstick/nude.png",
        },
        {
          name: "Red",
          image: "/image/lipstick/red.png",
        },
        {
          name: "Pink",
          image: "/image/lipstick/pink.png",
        },
      ],
    },

    {
      id: 3,
      name: "Soft Glow Blush",
      type: "MAKEUP",
      price: 250,
      image: "/image/blush/peach.png",
      shades: [
        {
          name: "Peach",
          image: "/image/blush/peach.png",
        },
        {
          name: "Pink",
          image: "/image/blush/pink.png",
        },
        {
          name: "Rose",
          image: "/image/blush/rose.png",
        },
      ],
    },

    {
      id: 4,
      name: "Lash Elegance Mascara",
      type: "MAKEUP",
      price: 300,
      image: "/image/mascara.png",
    },

    {
      id: 5,
      name: "Glass Shine Lip Gloss",
      type: "MAKEUP",
      price: 400,
      image: "/image/lip-gloss/clear.png",
      shades: [
        {
          name: "Clear",
          image: "/image/lip-gloss/clear.png",
        },
        {
          name: "Pink",
          image: "/image/lip-gloss/pink.png",
        },
      ],
    },

    {
      id: 6,
      name: "Nude Dreams Eyeshadow Palette",
      type: "MAKEUP",
      price: 1500,
      image: "/image/eyeshadow.png",
    },

    {
      id: 7,
      name: "Perfect Glow BB Cream",
      type: "MAKEUP",
      price: 800,
      image: "/image/bb-cream.png",
    },

    {
      id: 8,
      name: "Radiance Whitening Serum",
      type: "SKINCARE",
      price: 2500,
      image: "/image/whitening-serum.png",
    },

    {
      id: 9,
      name: "Pure Balance Niacinamide",
      type: "SKINCARE",
      price: 1800,
      image: "/image/niacinamide.png",
    },

    {
      id: 10,
      name: "Renewal Retinol Serum",
      type: "SKINCARE",
      price: 2000,
      image: "/image/retinol.png",
    },

    {
      id: 11,
      name: "Bright C Vitamin Serum",
      type: "SKINCARE",
      price: 2200,
      image: "/image/vitamin-c.png",
    },

    {
      id: 12,
      name: "Daily Shield Sunscreen",
      type: "SKINCARE",
      price: 1899,
      image: "/image/sunscreen.png",
    },
  ];

  const handleAddToCart = (product) => {
    setCart((previousCart) => [...previousCart, product]);

    alert(`${product.name} added to bag 🛍️`);
  };

  const handleBuyNow = (product) => {
    setDiscountCode("");
    setDiscountApplied(false);
    setCheckoutProduct(product);
  };

  const handleCartClick = () => {
    if (cart.length > 0) {
      setDiscountCode("");
      setDiscountApplied(false);
      setCheckoutProduct(cart[0]);
    } else {
      alert("Your bag is empty 🛍️");
    }
  };

  const handleSearchClick = () => {
    const searchBox = document.getElementById("search-box");

    if (searchBox) {
      searchBox.focus();

      searchBox.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  const handleWishlistChange = (product, isWishlisted) => {
    if (isWishlisted) {
      setWishlist((previousWishlist) => {
        const alreadyExists = previousWishlist.some(
          (item) => item.id === product.id
        );

        if (alreadyExists) {
          return previousWishlist;
        }

        return [...previousWishlist, product];
      });
    } else {
      setWishlist((previousWishlist) =>
        previousWishlist.filter(
          (item) => item.id !== product.id
        )
      );
    }
  };

  const handleWishlistClick = () => {
    setShowWishlist(true);
  };

  const handleRemoveWishlist = (productId) => {
    setWishlist((previousWishlist) =>
      previousWishlist.filter(
        (item) => item.id !== productId
      )
    );
  };

  const handleApplyDiscount = () => {
    if (
      discountCode.trim().toUpperCase() === "ALY10"
    ) {
      setDiscountApplied(true);

      alert(
        "Discount code ALY10 applied! You got 10% OFF 🎉"
      );
    } else {
      setDiscountApplied(false);

      alert("Invalid discount code ❌ Try ALY10");
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "ALL" ||
      product.type === selectedCategory;

    const matchesSearch =
      product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      product.type
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const discountAmount =
    discountApplied && checkoutProduct
      ? checkoutProduct.price * 0.1
      : 0;

  const totalAmount = checkoutProduct
    ? checkoutProduct.price + 200 - discountAmount
    : 0;

  return (
    <>
      <Navbar
        cartCount={cart.length}
        wishlistCount={wishlist.length}
        onCartClick={handleCartClick}
        onWishlistClick={handleWishlistClick}
        onSearchClick={handleSearchClick}
      />

      <main>
        {/* HOME */}
        <section id="home" className="hero">
          <div className="hero-content">
            <p className="hero-small">
              BEAUTY, SIMPLIFIED
            </p>

            <h1>
              Your Beauty.
              <br />
              Your Ritual.
            </h1>

            <p className="hero-text">
              Discover beauty essentials carefully
              selected to help you look and feel
              your best every day.
            </p>

            <a
              href="#shop"
              className="shop-button"
            >
              SHOP COLLECTION
            </a>
          </div>

          <div className="hero-image">
            <img
              src="/hero-beauty.png"
              alt="ALYSHÉ Beauty Collection"
            />
          </div>
        </section>

        {/* SHOP */}
        <section
          id="shop"
          className="products-section"
        >
          <div className="section-heading">
            <p>CURATED FOR YOU</p>

            <h2>Beauty Essentials</h2>

            <div className="category-buttons">
              <button
                className={
                  selectedCategory === "ALL"
                    ? "active-category"
                    : ""
                }
                onClick={() =>
                  setSelectedCategory("ALL")
                }
              >
                ALL
              </button>

              <button
                className={
                  selectedCategory === "MAKEUP"
                    ? "active-category"
                    : ""
                }
                onClick={() =>
                  setSelectedCategory("MAKEUP")
                }
              >
                MAKEUP
              </button>

              <button
                className={
                  selectedCategory === "SKINCARE"
                    ? "active-category"
                    : ""
                }
                onClick={() =>
                  setSelectedCategory("SKINCARE")
                }
              >
                SKINCARE
              </button>
            </div>

            <input
              id="search-box"
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
              className="search-input"
            />
          </div>

          <div className="product-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onBuyNow={handleBuyNow}
                  onWishlistChange={
                    handleWishlistChange
                  }
                />
              ))
            ) : (
              <p className="no-products">
                No products found 🔍
              </p>
            )}
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="about-section"
        >
          <div className="about-content">
            <p className="section-label">
              OUR STORY
            </p>

            <h2>Beauty Made Simple</h2>

            <p>
              ALYSHÉ is a beauty destination
              created for those who believe
              beauty should feel effortless,
              personal, and empowering.
            </p>

            <p>
              From makeup essentials to skincare
              rituals, we bring together carefully
              selected products to help you feel
              confident every day.
            </p>

            <p>
              Your beauty. Your ritual. Your way.
            </p>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="contact-section"
        >
          <div className="contact-content">
            <p className="section-label">
              GET IN TOUCH
            </p>

            <h2>We're Here to Help</h2>

            <p>
              Have a question about a product,
              shade, or your order? We would love
              to hear from you.
            </p>

            <div className="contact-info">
              <p>
                📧 Email: alyshebeauty@gmail.com
              </p>

              <p>
                📞 Phone: +92 300 0000000
              </p>

              <p>
                📍 Karachi, Pakistan
              </p>
            </div>

            <a
              href="#contact"
              className="help-button"
            >
              NEED HELP?
            </a>
          </div>
        </section>
      </main>

      {/* CHECKOUT */}
      {checkoutProduct && (
        <div
          className="checkout-overlay"
          onClick={(event) => {
            if (
              event.target.className ===
              "checkout-overlay"
            ) {
              setCheckoutProduct(null);
            }
          }}
        >
          <div className="checkout-sidebar">
            <button
              className="close-checkout"
              onClick={() =>
                setCheckoutProduct(null)
              }
            >
              ×
            </button>

            <p className="checkout-label">
              CHECKOUT
            </p>

            <h2>Complete Your Order</h2>

            <div className="checkout-product">
              <img
                src={
                  checkoutProduct.selectedShade
                    ?.image ||
                  checkoutProduct.image
                }
                alt={checkoutProduct.name}
              />

              <div>
                <h3>
                  {checkoutProduct.name}
                </h3>

                {checkoutProduct.selectedShade && (
                  <p>
                    Shade:{" "}
                    {
                      checkoutProduct
                        .selectedShade.name
                    }
                  </p>
                )}

                <p>
                  ₨
                  {checkoutProduct.price.toLocaleString(
                    "en-PK"
                  )}
                </p>
              </div>
            </div>

            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
            />

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
            />

            <label>Phone Number</label>
            <input
              type="tel"
              placeholder="+92 300 0000000"
            />

            <label>Delivery Address</label>
            <textarea
              rows="3"
              placeholder="Enter your complete address"
            />

            <label>Postal Code</label>
            <input
              type="text"
              placeholder="Enter postal code"
            />

            <div className="order-summary">
              <div>
                <span>Subtotal</span>

                <span>
                  ₨
                  {checkoutProduct.price.toLocaleString(
                    "en-PK"
                  )}
                </span>
              </div>

              <div>
                <span>
                  Delivery Charges
                </span>

                <span>₨200</span>
              </div>

              <div className="discount-input">
                <input
                  type="text"
                  placeholder="Enter ALY10"
                  value={discountCode}
                  onChange={(event) =>
                    setDiscountCode(
                      event.target.value
                    )
                  }
                />

                <button
                  onClick={
                    handleApplyDiscount
                  }
                >
                  APPLY
                </button>
              </div>

              {discountApplied && (
                <div>
                  <span>
                    Discount (10%)
                  </span>

                  <span>
                    -₨
                    {discountAmount.toLocaleString(
                      "en-PK"
                    )}
                  </span>
                </div>
              )}

              <div className="total-row">
                <span>Total</span>

                <span>
                  ₨
                  {totalAmount.toLocaleString(
                    "en-PK"
                  )}
                </span>
              </div>
            </div>

            <button
              className="place-order"
              onClick={() =>
                alert(
                  "Order placed successfully 🎉"
                )
              }
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      )}

      {/* WISHLIST */}
      {showWishlist && (
        <div
          className="wishlist-overlay"
          onClick={(event) => {
            if (
              event.target.className ===
              "wishlist-overlay"
            ) {
              setShowWishlist(false);
            }
          }}
        >
          <div className="wishlist-sidebar">
            <button
              className="close-wishlist"
              onClick={() =>
                setShowWishlist(false)
              }
            >
              ×
            </button>

            <p className="checkout-label">
              YOUR WISHLIST
            </p>

            <h2>Saved Beauty ♡</h2>

            {wishlist.length === 0 ? (
              <div className="empty-wishlist">
                <div className="empty-heart">
                  ♡
                </div>

                <h3>
                  Your wishlist is empty
                </h3>

                <p>
                  Save your favorite beauty
                  products here.
                </p>

                <button
                  className="continue-shopping"
                  onClick={() =>
                    setShowWishlist(false)
                  }
                >
                  CONTINUE SHOPPING
                </button>
              </div>
            ) : (
              <div className="wishlist-products">
                {wishlist.map((product) => (
                  <div
                    className="wishlist-item"
                    key={product.id}
                  >
                    <img
                      src={
                        product.selectedShade
                          ?.image ||
                        product.image
                      }
                      alt={product.name}
                    />

                    <div className="wishlist-item-info">
                      <p className="wishlist-type">
                        {product.type}
                      </p>

                      <h3>
                        {product.name}
                      </h3>

                      {product.selectedShade && (
                        <p className="wishlist-shade">
                          Shade:{" "}
                          {
                            product
                              .selectedShade.name
                          }
                        </p>
                      )}

                      <p className="wishlist-price">
                        ₨
                        {product.price.toLocaleString(
                          "en-PK"
                        )}
                      </p>

                      <div className="wishlist-buttons">
                        <button
                          className="wishlist-buy"
                          onClick={() => {
                            setShowWishlist(false);
                            handleBuyNow(
                              product
                            );
                          }}
                        >
                          BUY NOW
                        </button>

                        <button
                          className="wishlist-remove"
                          onClick={() =>
                            handleRemoveWishlist(
                              product.id
                            )
                          }
                        >
                          REMOVE
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default App;