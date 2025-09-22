import React from 'react';
import furnitureImg from './images/furniture.jpeg';

const Hero = () => {
  const [isMd, setIsMd] = React.useState(window.innerWidth >= 768);

  React.useEffect(() => {
    const handleResize = () => setIsMd(window.innerWidth >= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const sectionStyle = {
    backgroundColor: '#f9f1e7',
    padding: '48px 0',
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 16px',
    display: 'flex',
    flexDirection: isMd ? 'row' : 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
  };

  const textContainerStyle = {
    maxWidth: '600px',
  };

  const newArrivalStyle = {
    fontSize: '0.875rem', 
    color: '#6b7280', 
  };

  const headingStyle = {
    fontSize: '3rem', 
    fontWeight: '700',
    margin: '16px 0',
    lineHeight: '1.1',
  };

  const paragraphStyle = {
    color: '#4b5563', 
    marginBottom: '24px',
    fontSize: '1rem',
  };

  const buttonStyle = {
    backgroundColor: '#000000',
    color: '#ffffff',
    padding: '12px 24px',
    border: 'none',
    borderRadius: '6px',
    fontWeight: '600',
    cursor: 'pointer',
  };

  const [hover, setHover] = React.useState(false);

  if (hover) {
    buttonStyle.backgroundColor = '#374151'; 
  }

  const imgStyle = {
    width: isMd ? '50%' : '100%',
    marginTop: isMd ? 0 : '32px',
    objectFit: 'cover',
    borderRadius: '8px',
  };

  return (
    <section style={sectionStyle}>
      <div style={containerStyle}>
        <div style={textContainerStyle}>
          <p style={newArrivalStyle}>New Arrival</p>
          <h1 style={headingStyle}>Discover Our New Collection</h1>
          <p style={paragraphStyle}>
            Browse through our latest furniture collection designed to fit every style.
          </p>
          <button
            style={buttonStyle}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            Buy Now
          </button>
        </div>
        <img
          src={furnitureImg}
          alt="Furniture"
          style={imgStyle}
        />
      </div>
    </section>
  );
};

export default Hero;
