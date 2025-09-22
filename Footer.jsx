import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const [isMd, setIsMd] = React.useState(window.innerWidth >= 768);

  React.useEffect(() => {
    const handleResize = () => setIsMd(window.innerWidth >= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const footerStyle = {
    backgroundColor: '#f9f1e7',
    padding: '40px 20px',
    marginTop: '40px',
    fontFamily: 'Arial, sans-serif',
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: isMd ? 'row' : 'column',
    justifyContent: 'space-between',
    gap: '20px',
  };

  const brandStyle = {
    marginBottom: isMd ? 0 : '20px',
  };

  const headingStyle = {
    fontSize: '1.5rem',
    fontWeight: '700',
    marginBottom: '10px',
    color: '#333',
  };

  const subtextStyle = {
    fontSize: '0.9rem',
    color: '#555',
  };

  const linksContainerStyle = {
    display: 'flex',
    flexDirection: isMd ? 'row' : 'column',
    gap: '40px',
    fontSize: '0.9rem',
  };

  const sectionStyle = {};
  const sectionHeadingStyle = {
    fontWeight: '600',
    marginBottom: '10px',
    color: '#333',
  };

  const ulStyle = {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  };

  const liStyle = {
    marginBottom: '8px',
    cursor: 'pointer',
    transition: '0.2s',
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <div style={brandStyle}>
          <h3 style={headingStyle}>Furniro</h3>
          <p style={subtextStyle}>Furniture for every home</p>
        </div>

        <div style={linksContainerStyle}>
          <div style={sectionStyle}>
            <h4 style={sectionHeadingStyle}>Links</h4>
            <ul style={ulStyle}>
              <li style={liStyle}>
                <Link to="/home" style={{ textDecoration: 'none', color: '#333' }}>Home</Link>
              </li>
              <li style={liStyle}>
                <Link to="/shop" style={{ textDecoration: 'none', color: '#333' }}>Shop</Link>
              </li>
              <li style={liStyle}>
                <Link to="/contact" style={{ textDecoration: 'none', color: '#333' }}>Contact</Link>
              </li>
            </ul>
          </div>
          <div style={sectionStyle}>
            <h4 style={sectionHeadingStyle}>Help</h4>
            <ul style={ulStyle}>
              <li style={liStyle}>
                <Link to="/faqs" style={{ textDecoration: 'none', color: '#333' }}>FAQs</Link>
              </li>
              <li style={liStyle}>
                <Link to="/support" style={{ textDecoration: 'none', color: '#333' }}>Support</Link>
              </li>
              <li style={liStyle}>
                <Link to="/privacy" style={{ textDecoration: 'none', color: '#333' }}>Privacy Policy</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
