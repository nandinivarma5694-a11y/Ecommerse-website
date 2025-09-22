import React from 'react';
import diningImg from './images/dining.jpeg';
import livingImg from './images/living.webp'
import bedroomImg from './images/bedroom.webp';

const categories = [
  { name: 'Dining', img: diningImg },
  { name: 'Living', img: livingImg },
  { name: 'Bedroom', img: bedroomImg },
];

// const categories =[
//   { name: 'Dining', img: '/images/dining.jpeg' },
//   { name: 'Living', img: '/images/living.webp' },
//   { name: 'Bedroom', img: '/images/Bedroom.webp' },
// ];

const CategoryGrid = () => {
  const sectionStyle = {
    padding: '48px 0', 
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 16px',
  };

  const headingStyle = {
    fontSize: '1.875rem', 
    fontWeight: '700',
    marginBottom: '24px',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '24px', 
  };

  const cardStyle = {
    backgroundColor: '#f3f4f6',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    transition: 'box-shadow 0.3s ease',
    cursor: 'pointer',
  };

  const cardHoverStyle = {
    boxShadow: '0 10px 15px rgba(0,0,0,0.2)',
  };

  const imgStyle = {
    width: '100%',
    height: '256px', 
    objectFit: 'cover',
    display: 'block',
  };

  const nameStyle = {
    padding: '16px',
    textAlign: 'center',
    fontWeight: '600',
  };

  const [hoveredIndex, setHoveredIndex] = React.useState(null);

  return (
    <section style={sectionStyle}>
      <div style={containerStyle}>
        <h2 style={headingStyle}>Browse The Range</h2>
        <div style={gridStyle}>
          {categories.map((cat, i) => (
            <div
              key={i}
              style={{
                ...cardStyle,
                ...(hoveredIndex === i ? cardHoverStyle : {}),
              }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <img src={cat.img} alt={cat.name} style={imgStyle} />
              <div style={nameStyle}>{cat.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
