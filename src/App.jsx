import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { FaBuilding, FaBars, FaTimes } from 'react-icons/fa';
import { useState } from 'react';

// Pages (Inline for now to quickly stand up the site structure)
const Home = () => (
  <div>
    <section className="hero" style={{
      background: 'linear-gradient(rgba(11, 26, 48, 0.8), rgba(11, 26, 48, 0.8)), url("https://images.unsplash.com/photo-1541888086425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80") center/cover',
      color: 'white',
      padding: '120px 0',
      textAlign: 'center'
    }}>
      <div className="container animate-fade-in">
        <h1 style={{ color: 'white', fontSize: '3rem', marginBottom: '1.5rem' }}>Building the Future, Restoring the Past</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem', maxWidth: '800px', margin: '0 auto 2rem' }}>
          Premier construction and land development services delivering excellence, innovation, and sustainability to every project.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/projects" className="btn btn-primary">Our Projects</Link>
          <Link to="/contact" className="btn btn-secondary" style={{ borderColor: 'white', color: 'white' }}>Contact Us</Link>
        </div>
      </div>
    </section>

    <section className="section-padding container">
      <div className="text-center mb-4">
        <h2>Our Core Services</h2>
        <p className="text-light" style={{ marginTop: '1rem' }}>Comprehensive solutions for all your construction and development needs.</p>
      </div>
      <div className="grid grid-3">
        {[
          { title: 'Commercial Construction', desc: 'State-of-the-art office buildings and retail spaces built to your exact specifications.' },
          { title: 'Land Development', desc: 'Transforming raw land into thriving residential and commercial communities.' },
          { title: 'Project Management', desc: 'End-to-end management ensuring your project is delivered on time and within budget.' }
        ].map((service, i) => (
          <div key={i} style={{ padding: '2rem', backgroundColor: 'var(--bg-white)', borderRadius: '8px', boxShadow: 'var(--shadow-sm)', transition: 'var(--transition)' }} className="service-card">
            <h3 className="mb-2">{service.title}</h3>
            <p className="text-light">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const About = () => (
  <div className="container section-padding animate-fade-in">
    <h1 className="mb-3 text-center">About Us</h1>
    <div className="grid grid-2" style={{ alignItems: 'center' }}>
      <div>
        <h2 className="mb-2">A Legacy of Excellence</h2>
        <p className="mb-2">With over 20 years of experience in the construction and land development industry, we have built a reputation for delivering high-quality projects that stand the test of time.</p>
        <p>Our team of dedicated professionals works closely with clients, architects, and city planners to bring visions to life.</p>
      </div>
      <div>
        <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Construction Site" style={{ width: '100%', borderRadius: '8px', boxShadow: 'var(--shadow-md)' }} />
      </div>
    </div>
  </div>
);

const Services = () => (
  <div className="container section-padding animate-fade-in">
    <h1 className="mb-3 text-center">Our Services</h1>
    <p className="text-center mb-4">We offer a full spectrum of construction and development services.</p>
    <div className="grid grid-2">
       {[
          { title: 'General Contracting', desc: 'Expert oversight of your construction project from groundbreaking to ribbon-cutting.' },
          { title: 'Design-Build', desc: 'A seamless process where design and construction services are contracted by a single entity.' },
          { title: 'Site Preparation', desc: 'Clearing, excavation, and grading to prepare your land for successful development.' },
          { title: 'Custom Renovations', desc: 'Breathing new life into existing structures with modern upgrades and expansions.' }
        ].map((service, i) => (
          <div key={i} style={{ padding: '2rem', backgroundColor: 'var(--bg-white)', borderLeft: '4px solid var(--secondary-color)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 className="mb-2">{service.title}</h3>
            <p className="text-light">{service.desc}</p>
          </div>
        ))}
    </div>
  </div>
);

const Projects = () => (
  <div className="container section-padding animate-fade-in">
    <h1 className="mb-3 text-center">Featured Projects</h1>
    <div className="grid grid-3">
       {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} style={{ borderRadius: '8px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
            <img src={`https://images.unsplash.com/photo-1541888086425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80`} alt={`Project ${i}`} style={{ width: '100%', height: '250px', objectFit: 'cover' }} />
            <div style={{ padding: '1.5rem', backgroundColor: 'var(--bg-white)' }}>
              <h3 className="mb-1">Project Title {i}</h3>
              <p className="text-light">Commercial / 2023</p>
            </div>
          </div>
        ))}
    </div>
  </div>
);

const Contact = () => (
  <div className="container section-padding animate-fade-in">
    <h1 className="mb-3 text-center">Contact Us</h1>
    <div className="grid grid-2">
      <div style={{ backgroundColor: 'var(--bg-white)', padding: '2rem', borderRadius: '8px', boxShadow: 'var(--shadow-sm)' }}>
        <h2 className="mb-3">Get in Touch</h2>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Name</label>
            <input type="text" style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px' }} placeholder="Your Name" />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email</label>
            <input type="email" style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px' }} placeholder="Your Email" />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Message</label>
            <textarea rows="5" style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px' }} placeholder="How can we help you?"></textarea>
          </div>
          <button type="button" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Send Message</button>
        </form>
      </div>
      <div>
        <h2 className="mb-3">Office Location</h2>
        <p className="mb-1"><strong>Address:</strong> 123 Builder Way, Construct City, ST 12345</p>
        <p className="mb-1"><strong>Phone:</strong> (555) 123-4567</p>
        <p className="mb-3"><strong>Email:</strong> info@company.com</p>
        <div style={{ width: '100%', height: '300px', backgroundColor: '#e5e7eb', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p className="text-light">[Google Map Placeholder]</p>
        </div>
      </div>
    </div>
  </div>
);

// Navbar Component
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="logo">
          <FaBuilding color="var(--secondary-color)" /> Build<span>Corp</span>
        </Link>
        <div className={`nav-links ${isOpen ? 'active-mobile' : ''}`} style={{ display: isOpen ? 'flex' : undefined, flexDirection: isOpen ? 'column' : 'row', position: isOpen ? 'absolute' : 'static', top: '100%', left: 0, width: '100%', backgroundColor: 'var(--bg-white)', padding: isOpen ? '1rem 20px' : 0, boxShadow: isOpen ? 'var(--shadow-md)' : 'none' }}>
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setIsOpen(false)}>About Us</Link>
          <Link to="/services" onClick={() => setIsOpen(false)}>Services</Link>
          <Link to="/projects" onClick={() => setIsOpen(false)}>Projects</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
        </div>
        <div className="mobile-toggle" style={{ display: 'none', cursor: 'pointer', fontSize: '1.5rem', color: 'var(--primary-color)' }} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </nav>
  );
};

// Footer Component
const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        <div>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaBuilding color="var(--secondary-color)" /> BuildCorp</h4>
          <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>Your trusted partner in building the future and developing communities with excellence and integrity.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4>Legal</h4>
          <ul className="footer-links">
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms & Conditions</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} BuildCorp. All rights reserved.
      </div>
    </div>
  </footer>
);

// Main App Component
function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<div className="container section-padding"><h1 className="text-center">FAQ</h1><p className="text-center mt-4">Coming Soon.</p></div>} />
            <Route path="/privacy" element={<div className="container section-padding"><h1 className="text-center">Privacy Policy</h1><p className="text-center mt-4">Standard Privacy Policy terms will go here.</p></div>} />
            <Route path="/terms" element={<div className="container section-padding"><h1 className="text-center">Terms & Conditions</h1><p className="text-center mt-4">Standard Terms and Conditions will go here.</p></div>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
