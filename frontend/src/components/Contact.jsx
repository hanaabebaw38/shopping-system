import { useState } from "react";

function Contact() {
  const [orderId, setOrderId] = useState("");
  const [trackingResult, setTrackingResult] = useState(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  function handleTrackOrder(e) {
    e.preventDefault();
    if (!orderId.trim()) return;

    // Simulate tracking lookup
    setTrackingResult({
      id: orderId.toUpperCase(),
      status: "In Transit with Ethio Gebeya Express 🚚",
      eta: "Expected delivery within 24-48 hours",
      location: "Bole Distribution Center, Addis Ababa",
    });
  }

  function handleContactSubmit(e) {
    e.preventDefault();
    setFormSubmitted(true);
    e.target.reset();
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="section-heading">
        <p className="eyebrow">CUSTOMER SUPPORT & TRACKING</p>
        <h2>Track Your Order & Get in Touch</h2>
        <p>Need updates on a shipment or have a question? We are here to help you.</p>
      </div>

      <div className="contact-grid">
        {/* Order Tracking Box */}
        <div className="tracking-card">
          <h3>📦 Track Your Order</h3>
          <p>Enter your Ethio Gebeya Order ID (e.g. EG-2026) to see live status.</p>

          <form onSubmit={handleTrackOrder} className="tracking-form">
            <input
              type="text"
              placeholder="e.g. EG-7842"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary">
              Track Order
            </button>
          </form>

          {trackingResult && (
            <div className="tracking-status-box">
              <div className="status-badge">Status: {trackingResult.status}</div>
              <p><strong>Order ID:</strong> {trackingResult.id}</p>
              <p><strong>Current Hub:</strong> {trackingResult.location}</p>
              <p><strong>Estimated Arrival:</strong> {trackingResult.eta}</p>
            </div>
          )}

          <div className="direct-support-info">
            <h4>Direct Support Channels</h4>
            <p>📞 Call us: <strong>+251 911 000 000</strong></p>
            <p>💬 Telegram: <strong>@EthioGebeyaSupport</strong></p>
            <p>📍 Office: Addis Ababa, Ethiopia</p>
          </div>
        </div>

        {/* Contact Message Form */}
        <div className="message-card">
          <h3>✉️ Send Us a Message</h3>
          <p>Fill out the form below and our team will get back to you within 2 hours.</p>

          {formSubmitted ? (
            <div className="alert-success">
              ✓ Thank you! Your message has been received. Our team will contact you shortly.
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="e.g. Abebe Kebede"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Phone or Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="text"
                  placeholder="e.g. 0911... or user@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="How can we help you today? Inquire about products, vendor registration, or orders..."
                  rows="4"
                  required
                />
              </div>

              <button className="btn btn-primary" type="submit">
                Send Message →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default Contact;
