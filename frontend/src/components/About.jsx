import "./About.css";

function About() {
  const categories = [
    {
      name: "Ethiopian Traditional & Modern Clothes",
      image:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Quality Shoes & Footwear",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Electronics & Smart Devices",
      image:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Fresh Food Items & Spices",
      image:
        "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Home & Kitchen Appliances",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Beauty & Personal Care",
      image:
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <section className="section about-section" id="about">
      <div className="about-hero">
        <div className="about-hero-text">
          <p className="eyebrow">ABOUT OUR STORE</p>
          <h2>Ethio Gebeya — Shopping Made Simple</h2>
          <p>
            Welcome to Ethio Gebeya (ኢትዮ ገበያ), your trusted online shopping destination
            in Ethiopia. We make it easy for customers to discover quality products, shop
            safely, and enjoy fast delivery from the comfort of home.
          </p>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80"
            alt="Ethio Gebeya shopping experience"
          />
        </div>
      </div>

      <div className="about-story-grid">
        <article className="info-card">
          <h3>Who is Ethio Gebeya?</h3>
          <p>
            Ethio Gebeya is an Ethiopian online marketplace built to connect shoppers with
            trusted sellers and verified products. We bring together everyday essentials,
            modern fashion, electronics, authentic Ethiopian goods, and home necessities in one
            convenient and dependable platform.
          </p>
        </article>

        <article className="info-card">
          <h3>Who are your customers?</h3>
          <p>
            Our customers are busy families, students, professionals, entrepreneurs, and anyone
            who wants a smarter, easier way to shop in Ethiopia. We serve people looking for
            quality products, fair prices, reliable delivery, and a secure online shopping
            experience.
          </p>
        </article>

        <article className="info-card">
          <h3>What problem does our website solve?</h3>
          <p>
            Many shoppers still face limited access to trusted sellers, inconsistent product
            quality, long travel times, and frustrating buying experiences. Ethio Gebeya solves
            this by making online shopping simple, reliable, and local — with verified products,
            clear pricing, and quick doorstep delivery.
          </p>
        </article>
      </div>

      <div className="mission-vision">
        <div className="mission-box">
          <h3>Our Mission</h3>
          <p>
            To make shopping easy, affordable, and trustworthy for every Ethiopian household by
            connecting customers to quality products and dependable service.
          </p>
        </div>

        <div className="mission-box">
          <h3>Our Vision</h3>
          <p>
            To become Ethiopia's most loved and dependable digital marketplace, empowering local
            businesses and customers through modern and convenient commerce.
          </p>
        </div>
      </div>

      <div className="why-shop">
        <h3>Why Shop With Us?</h3>
        <ul>
          <li>Verified quality products from trusted sellers</li>
          <li>Fast and reliable delivery across Ethiopia</li>
          <li>Easy pricing in ETB with transparent product listings</li>
          <li>Secure payment options including Telebirr and CBE Birr</li>
          <li>Fresh, fashionable, and practical products for every lifestyle</li>
          <li>Friendly customer support and a smooth shopping experience</li>
        </ul>
      </div>

      <h2 className="category-title">Featured Highlights</h2>

      <div className="about-categories">
        {categories.map((category) => (
          <div className="about-card" key={category.name}>
            <img src={category.image} alt={category.name} loading="lazy" />
            <h3>{category.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;
