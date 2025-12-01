import React from 'react';

function Shop() {
  const products = [
    {
      id: 1,
      name: 'Pink Rose',
      image: '/pink.jpg',
      description: 'A pink rose adds a soft, elegant touch to the bouquet, symbolizing sweetness and affection.',
      price: '₱550'
    },
    {
      id: 2,
      name: 'Red Rose',
      image: '/red.jpg',
      description: 'A red rose brings bold beauty to the bouquet, symbolizing deep love and passion.',
      price: '₱500'
    },
    {
      id: 3,
      name: 'Sunflower',
      image: '/sun.jpg',
      description: 'A sunflower brightens the bouquet with its vibrant yellow petals, symbolizing warmth, joy, and positivity.',
      price: '₱500'
    },
    {
      id: 4,
      name: 'Yellow Rose',
      image: '/yellow.jpeg',
      description: 'A yellow rose adds a cheerful, uplifting touch to the bouquet, symbolizing friendship and happiness.',
      price: '₱500'
    }
  ];

  return (
    <section id="shop">
      <h2>Our Flower Collection</h2>
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <img src={product.image} alt={product.name} style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px' }} />
            <p>{product.description}</p>
            <h3>{product.price}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Shop;
