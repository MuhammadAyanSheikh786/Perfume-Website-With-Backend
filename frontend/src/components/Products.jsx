// src/components/Products.jsx
import React, { useState } from 'react';

function Products() {
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: 'Noir Absolu',
      category: 'Eau de Parfum',
      price: 285,
      image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop',
      isNew: true,
    },
    {
      id: 2,
      name: 'Rose Impériale',
      category: 'Eau de Parfum',
      price: 320,
      image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop',
      isNew: false,
    },
    {
      id: 3,
      name: 'Oud Royal',
      category: 'Parfum Intense',
      price: 450,
      image: 'https://images.unsplash.com/photo-1590736969955-71cc94801759?q=80&w=800&auto=format&fit=crop',
      isNew: false,
    },
    {
      id: 4,
      name: 'Ambre Sacrée',
      category: 'Eau de Parfum',
      price: 295,
      image: 'https://images.unsplash.com/photo-1619994403073-2cec844b8e63?q=80&w=800&auto=format&fit=crop',
      isNew: true,
    },
    {
      id: 5,
      name: 'Jasmin Nocturne',
      category: 'Eau de Parfum',
      price: 275,
      image: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?q=80&w=800&auto=format&fit=crop',
      isNew: false,
    },
    {
      id: 6,
      name: 'Vétivier Sublime',
      category: 'Eau de Toilette',
      price: 195,
      image: 'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?q=80&w=800&auto=format&fit=crop',
      isNew: false,
    },
  ];

  return (
    <section id="perfumes" className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <p className="text-champagne text-sm tracking-widest uppercase mb-4">
            Our Collection
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal mb-6">
            Signature Perfumes
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-lg">
            Each fragrance tells a unique story, crafted with the finest ingredients 
            from around the world
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {products.map((product) => (
            <article
              key={product.id}
              className="group"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Product Image */}
              <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-ivory">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* New Badge */}
                {product.isNew && (
                  <span className="absolute top-4 left-4 bg-charcoal text-white text-xs tracking-widest uppercase px-3 py-1">
                    New
                  </span>
                )}

                {/* Quick Actions */}
                <div
                  className={`absolute inset-x-4 bottom-4 flex gap-2 transition-all duration-500 ${
                    hoveredProduct === product.id
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4'
                  }`}
                >
                  <button className="flex-1 bg-white text-charcoal py-3 text-sm tracking-wider uppercase hover:bg-charcoal hover:text-white transition-colors duration-300">
                    Quick View
                  </button>
                  <button
                    className="w-12 h-12 bg-white flex items-center justify-center hover:bg-charcoal hover:text-white transition-colors duration-300"
                    aria-label="Add to wishlist"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="text-center">
                <p className="text-muted text-sm tracking-wide mb-2">
                  {product.category}
                </p>
                <h3 className="font-serif text-xl lg:text-2xl text-charcoal mb-2 group-hover:text-champagne transition-colors duration-300">
                  {product.name}
                </h3>
                <p className="text-charcoal text-lg">
                  ${product.price}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-16">
          <a
            href="#all-perfumes"
            className="inline-flex items-center gap-3 border border-charcoal text-charcoal px-10 py-4 text-sm tracking-widest uppercase hover:bg-charcoal hover:text-white transition-all duration-300"
          >
            View All Perfumes
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Products;