import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Categories from "./components/Categories";
import Products from "./components/Products";
import GlobalSearch from "./components/GlobalSearch";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import React from "react";
function App() {
  const [activePage, setActivePage] = useState("home");
  const [globalSearchQuery, setGlobalSearchQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState(null);
  const [checkoutForm, setCheckoutForm] = useState({
    name: "",
    phone: "",
    city: "Addis Ababa",
    subCity: "Bole",
    paymentMethod: "telebirr",
  });



// Show a temporary toast notification when adding items
  function showToast(msg) {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }

  // Add item to cart with quantity management
  function addToCart(product) {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });

    showToast(`✓ "${product.name}" added to your cart!`);
  }

  // Increment or decrement quantity
  function updateQuantity(productId, delta) {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  }

  // Remove single item from cart
  function removeFromCart(productId) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  }

  // Clear entire cart
  function clearCart() {
    if (window.confirm("Are you sure you want to clear your shopping cart?")) {
      setCart([]);
    }
  }

  // Calculations
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );
  // Free delivery for orders >= 2500 ETB
  const deliveryFee = subtotal >= 2500 || subtotal === 0 ? 0 : 150;
  const grandTotal = subtotal + deliveryFee;

  // Handle Checkout submission
  function handlePlaceOrder(e) {
    e.preventDefault();
    if (!checkoutForm.name || !checkoutForm.phone) {
      alert("Please fill in your name and phone number.");
      return;
    }

    const orderNum = "EG-" + Math.floor(10000 + Math.random() * 90000);
    setOrderCompleted({
      orderId: orderNum,
      ...checkoutForm,
      total: grandTotal,
      itemCount: cartCount,
    });

    setCart([]);
    setIsCheckingOut(false);
  }

  const navigateTo = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app-container">
      {/* Dynamic Navbar with Own Page Switching */}
      <Navbar
        activePage={activePage}
        setActivePage={navigateTo}
        cartCount={cartCount}
        searchQuery={globalSearchQuery}
        onSearchQueryChange={setGlobalSearchQuery}
      />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <aside className="toast-notification" role="status" aria-live="polite">
          {toastMessage}
        </aside>
      )}

      {/* Main Multi-Page View Container */}
      <main className="main-content">
        {activePage === "search" && (
          <GlobalSearch query={globalSearchQuery} onAdd={addToCart} />
        )}

        {/* PAGE 1: HOME */}
        {activePage === "home" && (
          <Home
            setActivePage={navigateTo}
            onAdd={addToCart}
            onSelectCategory={(cat) => setSelectedCategory(cat)}
          />
        )}

        {/* PAGE 2: CATEGORIES */}
        {activePage === "categories" && (
          <Categories
            onSelectCategory={(cat) => setSelectedCategory(cat)}
            setActivePage={navigateTo}
            onAdd={addToCart}
          />
        )}

        {/* PAGE 3: PRODUCTS */}
        {activePage === "products" && (
          <Products
            onAdd={addToCart}
            activeCategory={selectedCategory}
            onSelectCategory={(cat) => setSelectedCategory(cat)}
          />
        )}

        {/* PAGE 4: ABOUT US */}
        {activePage === "about" && <About />}

        {/* PAGE 5: TRACK ORDER & CONTACT */}
        {activePage === "contact" && <Contact />}

        {/* PAGE 6: SHOPPING CART */}
        {activePage === "cart" && (
          <section className="section cart-section">
            <div className="section-heading">
              <p className="eyebrow">REVIEW YOUR BASKET</p>
              <h2>Your Shopping Cart</h2>
              <p>Review selected items, modify quantities, and complete your order.</p>
            </div>

            {orderCompleted && (
              <div className="order-success-card">
                <span className="success-icon">🎉</span>
                <h3>Order Placed Successfully!</h3>
                <p>
                  Thank you, <strong>{orderCompleted.name}</strong>! Your order number is{" "}
                  <span className="order-highlight">{orderCompleted.orderId}</span>.
                </p>
                <p>
                  We have notified our delivery team for <strong>{orderCompleted.subCity}, {orderCompleted.city}</strong>.
                  Payment method: <strong>{orderCompleted.paymentMethod.toUpperCase()}</strong> ({orderCompleted.total.toLocaleString()} ETB).
                </p>
                <div style={{ marginTop: "18px", display: "flex", gap: "12px", justifyContent: "center" }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      setOrderCompleted(null);
                      navigateTo("products");
                    }}
                  >
                    Continue Shopping
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      setOrderCompleted(null);
                      navigateTo("contact");
                    }}
                  >
                    Track Order Status →
                  </button>
                </div>
              </div>
            )}

            {cart.length === 0 && !orderCompleted ? (
              <div className="empty-cart-view">
                <span className="empty-cart-icon">🛒</span>
                <h3>Your shopping cart is empty</h3>
                <p>Explore thousands of products with verified quality and local delivery.</p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => navigateTo("products")}
                >
                  Browse Store Products →
                </button>
              </div>
            ) : cart.length > 0 && (
              <div className="cart-layout">
                {/* Cart Items List */}
                <div className="cart-items-container">
                  <div className="cart-header-row">
                    <span>Product</span>
                    <span>Unit Price</span>
                    <span>Quantity</span>
                    <span>Total</span>
                    <span>Action</span>
                  </div>

                  {cart.map((item) => (
                    <div className="cart-item-row" key={item.id}>
                      <div className="cart-item-info">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="cart-thumb"
                        />
                        <div>
                          <strong>{item.name}</strong>
                          <small className="cart-item-cat">{item.category}</small>
                        </div>
                      </div>

                      <div className="cart-item-price">
                        {item.price.toLocaleString()} ETB
                      </div>

                      <div className="quantity-controls">
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span className="qty-number">{item.quantity}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <div className="cart-item-subtotal">
                        {(item.price * item.quantity).toLocaleString()} ETB
                      </div>

                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                        title="Remove item"
                        aria-label="Remove item"
                      >
                        🗑️
                      </button>
                    </div>
                  ))}

                  <div className="cart-actions-bar">
                    <button
                      type="button"
                      className="btn-outline-danger"
                      onClick={clearCart}
                    >
                      Clear Entire Cart
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => navigateTo("products")}
                    >
                      + Add More Items
                    </button>
                  </div>
                </div>

                {/* Order Summary Box */}
                <div className="cart-summary-card">
                  <h3>Order Summary</h3>

                  <div className="summary-line">
                    <span>Subtotal ({cartCount} items):</span>
                    <strong>{subtotal.toLocaleString()} ETB</strong>
                  </div>

                  <div className="summary-line">
                    <span>Delivery Fee:</span>
                    <span>
                      {deliveryFee === 0 ? (
                        <span className="free-delivery-badge">FREE</span>
                      ) : (
                        `${deliveryFee} ETB`
                      )}
                    </span>
                  </div>

                  {subtotal < 2500 && (
                    <p className="free-delivery-hint">
                      💡 Add {(2500 - subtotal).toLocaleString()} ETB more for <strong>FREE Delivery</strong>!
                    </p>
                  )}

                  <div className="summary-total-line">
                    <span>Grand Total:</span>
                    <span className="total-price-tag">
                      {grandTotal.toLocaleString()} ETB
                    </span>
                  </div>

                  <button
                    type="button"
                    className="btn-checkout"
                    onClick={() => setIsCheckingOut(true)}
                  >
                    Proceed to Checkout 💳
                  </button>

                  <div className="accepted-payments">
                    <small>Accepted Payment Methods:</small>
                    <div>
                      <span>📱 Telebirr</span>
                      <span>🏦 CBE Birr</span>
                      <span>💵 Cash on Delivery</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* Checkout Modal */}
        {isCheckingOut && (
          <div className="modal-backdrop" onClick={() => setIsCheckingOut(false)}>
            <div
              className="checkout-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h3>🛍️ Checkout with Ethio Gebeya</h3>
                <button
                  type="button"
                  className="close-modal-btn"
                  onClick={() => setIsCheckingOut(false)}
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handlePlaceOrder} className="checkout-form">
                <div className="form-group">
                  <label htmlFor="checkout-name">Recipient Full Name *</label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    placeholder="e.g. Almaz Bekele"
                    value={checkoutForm.name}
                    onChange={(e) =>
                      setCheckoutForm({ ...checkoutForm, name: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="checkout-phone">Phone Number (Telebirr / CBE) *</label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    placeholder="e.g. 0911234567"
                    value={checkoutForm.phone}
                    onChange={(e) =>
                      setCheckoutForm({ ...checkoutForm, phone: e.target.value })
                    }
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="checkout-city">City *</label>
                    <select
                      id="checkout-city"
                      value={checkoutForm.city}
                      onChange={(e) =>
                        setCheckoutForm({ ...checkoutForm, city: e.target.value })
                      }
                    >
                      <option value="Addis Ababa">Addis Ababa</option>
                      <option value="Hawassa">Hawassa</option>
                      <option value="Adama">Adama (Nazret)</option>
                      <option value="Bahir Dar">Bahir Dar</option>
                      <option value="Dire Dawa">Dire Dawa</option>
                      <option value="Mekelle">Mekelle</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="checkout-subcity">Sub-city / Area *</label>
                    <input
                      id="checkout-subcity"
                      type="text"
                      required
                      placeholder="e.g. Bole Medhanialem"
                      value={checkoutForm.subCity}
                      onChange={(e) =>
                        setCheckoutForm({ ...checkoutForm, subCity: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Payment Method *</label>
                  <div className="payment-options">
                    <label className="payment-radio">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="telebirr"
                        checked={checkoutForm.paymentMethod === "telebirr"}
                        onChange={(e) =>
                          setCheckoutForm({
                            ...checkoutForm,
                            paymentMethod: e.target.value,
                          })
                        }
                      />
                      <span>📱 Telebirr</span>
                    </label>

                    <label className="payment-radio">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cbe"
                        checked={checkoutForm.paymentMethod === "cbe"}
                        onChange={(e) =>
                          setCheckoutForm({
                            ...checkoutForm,
                            paymentMethod: e.target.value,
                          })
                        }
                      />
                      <span>🏦 CBE Birr / Commercial Bank</span>
                    </label>

                    <label className="payment-radio">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cash"
                        checked={checkoutForm.paymentMethod === "cash"}
                        onChange={(e) =>
                          setCheckoutForm({
                            ...checkoutForm,
                            paymentMethod: e.target.value,
                          })
                        }
                      />
                      <span>💵 Cash on Delivery</span>
                    </label>
                  </div>
                </div>

                <div className="checkout-total-box">
                  <span>Total Amount Due:</span>
                  <strong>{grandTotal.toLocaleString()} ETB</strong>
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                  Confirm & Place Order
                </button>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* Global Footer with Dynamic Page Switching */}
      <Footer setActivePage={navigateTo} />
    </div>
  );
}

export default App;
