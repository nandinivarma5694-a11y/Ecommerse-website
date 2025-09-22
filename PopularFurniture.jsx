import React from 'react';
import room1 from './images/room1.jpeg';
import room2 from './images/room2.jpeg';
import room3 from './images/room3.jpeg';

const images = [room1, room2, room3];

const PopularFurniture = () => {
  const sectionStyle = {
    padding: '48px 0',
    backgroundColor: '#f9fafb',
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
    backgroundColor: '#fff',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    borderRadius: '8px',
    overflow: 'hidden',
  };

  const imgStyle = {
    width: '100%',
    height: '240px',
    objectFit: 'cover',
    display: 'block',
  };

  return (
    <section style={sectionStyle}>
      <div style={containerStyle}>
        <h2 style={headingStyle}>Armature Furniture</h2>
        <div style={gridStyle}>
          {images.map((imgSrc, index) => (
            <div key={index} style={cardStyle}>
              <img src={imgSrc} alt={`Room ${index + 1}`} style={imgStyle} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularFurniture;
