import React, { useState, useEffect } from 'react';
import { Menu, X, Anchor, Fish, Package, Phone, Mail, MapPin, ArrowRight, Check } from 'lucide-react';
import './App.css';

const LankaMarine = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollPosition, setScrollPosition] = useState(0);

  const LOGO_URL = '/images/logo.jpeg'; // Update this path if needed

  useEffect(() => {
    const handleScroll = () => setScrollPosition(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'products', label: 'Products' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' }
  ];

  const services = [
    {
      id: 'fresh-fish',
      icon: Fish,
      title: 'Fresh Fish Supply & Export',
      description: 'Premium quality fresh fish sourced from sustainable fisheries',
      details: [
        'Daily catch from local fisheries',
        'Temperature-controlled logistics',
        'International export compliance',
        'Customized packaging'
      ],
      image: '🐟'
    },
    {
      id: 'dried-fish',
      icon: Package,
      title: 'Dried Fish Products',
      description: 'Carefully dried and processed fish for extended shelf life',
      details: [
        'Traditional drying methods',
        'Hygiene certified facilities',
        'Bulk and retail options',
        'Export-ready packaging'
      ],
      image: '🐠'
    },
    {
      id: 'marine-equipment',
      icon: Anchor,
      title: 'Marine Equipment Import',
      description: 'Quality fishing and marine equipment from international suppliers',
      details: [
        'Fishing nets and gear',
        'Navigation equipment',
        'Boat maintenance supplies',
        'Safety equipment'
      ],
      image: '⚓'
    }
  ];

  const products = [
    { name: 'Fresh Red Snapper', category: 'Fresh Fish', price: 'Premium', rating: 4.8 },
    { name: 'Dried Sardines', category: 'Dried Fish', price: 'Bulk Orders', rating: 4.6 },
    { name: 'Fishing Net Kit', category: 'Marine Equipment', price: 'Competitive', rating: 4.7 },
    { name: 'Fresh Tuna Fillets', category: 'Fresh Fish', price: 'Premium', rating: 4.9 },
    { name: 'Salted Fish Mix', category: 'Dried Fish', price: 'Bulk Orders', rating: 4.5 },
    { name: 'GPS Navigator System', category: 'Marine Equipment', price: 'Competitive', rating: 4.8 }
  ];

  const testimonials = [
    { company: 'Global Seafood Ltd', quote: 'Reliable supplier with consistent quality', author: 'John Smith' },
    { company: 'Asian Trade Partners', quote: 'Excellent logistics and customer service', author: 'Maria Chen' },
    { company: 'European Fish Markets', quote: 'Best prices in the region', author: 'Hans Mueller' }
  ];

  return (
    <div className="main-container">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-content">
          {/* Logo Section */}
          <div className="logo-section">
            <img 
              src={LOGO_URL} 
              alt="Lanka Marine Logo" 
              className="logo-img"
            />
            <p>Lanka Marine</p>
          </div>

          {/* Desktop Menu */}
          <div className="desktop-menu">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`menu-item ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="mobile-menu-btn"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="mobile-menu">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  setMenuOpen(false);
                }}
                className="mobile-menu-item"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      {activeSection === 'home' && (
        <section className="hero-section">
          <div className="hero-content">
            <div className="logo-hero">
              <img 
                src={LOGO_URL} 
                alt="Lanka Marine Logo" 
                className="logo-hero-img"
              />
            </div>

            <h1 className="hero-title">
              Premium Marine
              <span className="hero-title-accent">Products & Services</span>
            </h1>

            <p className="hero-description">
              Lanka Marine Import and Export Pvt Ltd delivers premium fresh fish, dried fish products, and marine equipment to global markets with reliability and excellence.
            </p>

            <div className="hero-buttons">
              <button
                onClick={() => setActiveSection('services')}
                className="btn btn-primary"
              >
                Explore Services <ArrowRight size={20} />
              </button>
              <button
                onClick={() => setActiveSection('contact')}
                className="btn btn-secondary"
              >
                Get in Touch
              </button>
            </div>

            {/* Stats */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">500+</div>
                <div className="stat-label">Clients Worldwide</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">25+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">100%</div>
                <div className="stat-label">Quality Assured</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Services Section */}
      {activeSection === 'services' && (
        <section className="services-section">
          <div className="section-container">
            <div className="section-header">
              <h2>Our Services</h2>
              <p>Comprehensive solutions for your marine needs</p>
            </div>

            <div className="services-grid">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <div key={service.id} className="service-card">
                    <div className="service-emoji">{service.image}</div>
                    <Icon className="service-icon" />
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-desc">{service.description}</p>

                    <div className="service-details">
                      {service.details.map((detail, idx) => (
                        <div key={idx} className="detail-item">
                          <Check size={20} className="check-icon" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Products Section */}
      {activeSection === 'products' && (
        <section className="products-section">
          <div className="section-container">
            <div className="section-header">
              <h2>Our Products</h2>
              <p>Handpicked quality products for your business</p>
            </div>

            <div className="products-grid">
              {products.map((product, idx) => (
                <div key={idx} className="product-card">
                  <div className="product-image">
                    {idx % 3 === 0 ? '🐟' : idx % 3 === 1 ? '🐠' : '⚓'}
                  </div>
                  <div className="product-content">
                    <span className="product-category">{product.category}</span>
                    <h3 className="product-name">{product.name}</h3>
                    <div className="product-footer">
                      <span className="product-price">{product.price}</span>
                      <span className="product-rating">★ {product.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About Section */}
      {activeSection === 'about' && (
        <section className="about-section">
          <div className="section-container">
            <h2 className="section-title">About Lanka Marine</h2>

            <div className="about-content">
              <div className="about-grid">
                <div className="about-card">
                  <h3>Our Story</h3>
                  <p>
                    Lanka Marine Import and Export Pvt Ltd has been a trusted name in the global marine trade for over 25 years. Founded with a vision to connect quality marine products from Sri Lanka to the world market.
                  </p>
                  <p>
                    We specialize in fresh fish supply, dried fish products, and marine equipment import, serving over 500 clients across Asia, Europe, and beyond.
                  </p>
                </div>

                <div className="about-card">
                  <h3>Our Values</h3>
                  <ul className="values-list">
                    <li>
                      <Check size={20} />
                      <span><strong>Quality:</strong> Premium products only</span>
                    </li>
                    <li>
                      <Check size={20} />
                      <span><strong>Reliability:</strong> On-time delivery always</span>
                    </li>
                    <li>
                      <Check size={20} />
                      <span><strong>Sustainability:</strong> Eco-friendly practices</span>
                    </li>
                    <li>
                      <Check size={20} />
                      <span><strong>Innovation:</strong> Modern logistics</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <h3 className="testimonials-title">Client Testimonials</h3>
            <div className="testimonials-grid">
              {testimonials.map((testimonial, idx) => (
                <div key={idx} className="testimonial-card">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="testimonial-quote">"{testimonial.quote}"</p>
                  <div className="testimonial-author">
                    <p className="author-name">{testimonial.author}</p>
                    <p className="author-company">{testimonial.company}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      {activeSection === 'contact' && (
        <section className="contact-section">
          <div className="section-container">
            <h2 className="section-title">Get in Touch</h2>
            <p className="contact-subtitle">We'd love to hear from you</p>

            <div className="contact-grid">
              {/* Contact Form */}
              <div className="contact-form-card">
                <form className="contact-form">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" placeholder="Your name" />
                  </div>

                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" placeholder="your@email.com" />
                  </div>

                  <div className="form-group">
                    <label>Company</label>
                    <input type="text" placeholder="Your company" />
                  </div>

                  <div className="form-group">
                    <label>Message</label>
                    <textarea rows="4" placeholder="Your message here..."></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary">
                    Send Message
                  </button>
                </form>
              </div>

              {/* Contact Info */}
              <div className="contact-info">
                <div className="info-card">
                  <div className="info-header">
                    <Phone size={32} />
                    <h4>Phone</h4>
                  </div>
                  <p>+94 77 413 7573</p>
                </div>

                <div className="info-card">
                  <div className="info-header">
                    <Mail size={32} />
                    <h4>Email</h4>
                  </div>
                  <p>lankamarine@gmail.com</p>
                </div>

                <div className="info-card">
                  <div className="info-header">
                    <MapPin size={32} />
                    <h4>Address</h4>
                  </div>
                  <p>123 Road</p>
                  <p>Sainthamaruthu, Sri Lanka</p>
                </div>

                <div className="hours-card">
                  <h4>Business Hours</h4>
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p>Saturday: 10:00 AM - 4:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-grid">
            <div className="footer-section">
              <h4>Lanka Marine</h4>
              <p>Premium marine products and services since 2000</p>
            </div>

            <div className="footer-section">
              <h4>Services</h4>
              <ul>
                <li>Fresh Fish Supply</li>
                <li>Dried Fish Products</li>
                <li>Marine Equipment</li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li>About Us</li>
                <li>Products</li>
                <li>Contact</li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Certifications</h4>
              <ul>
                <li>ISO 9001:2015</li>
                <li>HACCP Certified</li>
                <li>Export Approved</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2024 Lanka Marine Import and Export (Pvt) Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LankaMarine;