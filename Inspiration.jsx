import React from 'react';

const Inspiration = () => {
  const sectionStyle = {
    padding: '48px 0', 
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 16px',
    textAlign: 'center',
  };

  const headingStyle = {
    fontSize: '1.875rem', 
    fontWeight: '700',
    marginBottom: '16px',
  };

  const paragraphStyle = {
    marginBottom: '24px',
    fontSize: '1rem',
    color: '#000',
  };

  const buttonStyle = {
    padding: '12px 24px',
    backgroundColor: '#000000',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600',
  };

  const [hover, setHover] = React.useState(false);

  if (hover) {
    buttonStyle.backgroundColor = '#374151'; 
  }

  return (
    <section style={sectionStyle}>
      <div style={containerStyle}>
        <h2 style={headingStyle}>50+ Beautiful Rooms Inspiration</h2>
        <p style={paragraphStyle}>Our designer-curated collection of living spaces.</p>
        <button
          style={buttonStyle}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          Explore More
        </button>
      </div>
    </section>
  );
};

export default Inspiration;
