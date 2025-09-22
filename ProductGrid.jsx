import React from 'react';
import chairImg from './images/chair.jpeg';
import lampImg from './images/lamp.jpeg';
import sofaImg from './images/sofa.jpeg';
import bedImg from './images/bed.jpeg';

const products = [
  { title: 'Stylish Chair', price: '$150', img: chairImg },
  { title: 'Modern Lamp', price: '$80', img: lampImg },
  { title: 'Cozy Sofa', price: '$350', img: sofaImg },
  { title: 'Elegant Bed', price: '$500', img: bedImg },
];

const ProductGrid = () => {
  const [hoveredIndex, setHoveredIndex] = React.useState(null);

  const sectionStyle = {
    padding: '48px 0',
    backgroundColor: '#f9f1e7',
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
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '24px',
  };

  const cardBaseStyle = {
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    transition: 'box-shadow 0.3s ease',
    cursor: 'pointer',
  };

  const imgStyle = {
    width: '100%',
    height: '240px',
    objectFit: 'cover',
    display: 'block',
  };

  const cardContentStyle = {
    padding: '16px',
  };

  const titleStyle = {
    fontWeight: '600',
    marginBottom: '8px',
  };

  const priceStyle = {
    color: '#ca8a04',
    fontWeight: '700',
  };

  return (
    <section style={sectionStyle}>
      <div style={containerStyle}>
        <h2 style={headingStyle}>Our Products</h2>
        <div style={gridStyle}>
          {products.map((prod, i) => (
            <div
              key={i}
              style={{
                ...cardBaseStyle,
                ...(hoveredIndex === i ? { boxShadow: '0 10px 15px rgba(0,0,0,0.2)' } : {}),
              }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <img src={prod.img} alt={prod.title} style={imgStyle} />
              <div style={cardContentStyle}>
                <h3 style={titleStyle}>{prod.title}</h3>
                <p style={priceStyle}>{prod.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
