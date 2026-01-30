// src/components/Collections.jsx
import React from 'react';

function Collections() {
  const collections = [
    {
      id: 1,
      name: 'Les Floraux',
      description: 'Delicate floral compositions',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop',
      count: 12,
    },
    {
      id: 2,
      name: 'Les Orientaux',
      description: 'Rich, warm, and sensual',
      image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=1200&auto=format&fit=crop',
      count: 8,
    },
    {
      id: 3,
      name: 'Les Boisés',
      description: 'Woody elegance refined',
      image: 'https://images.unsplash.com/photo-1595535873420-a599195b3f4a?q=80&w=1200&auto=format&fit=crop',
      count: 10,
    },
  ];

  return (
    <section id="collections" className="py-24 lg:py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <p className="text-champagne text-sm tracking-widest uppercase mb-4">
              Curated For You
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal">
              Explore Collections
            </h2>
          </div>
          <a
            href="#all-collections"
            className="text-charcoal text-sm tracking-widest uppercase flex items-center gap-2 group"
          >
            View All
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2"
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

        {/* Collections Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {collections.map((collection, index) => (
            <a
              key={collection.id}
              href={`#collection-${collection.id}`}
              className={`group relative overflow-hidden ${
                index === 0 ? 'md:col-span-2 lg:col-span-1 md:aspect-[2/1] lg:aspect-[3/4]' : 'aspect-[3/4]'
              }`}
            >
              {/* Image */}
              <div className="absolute inset-0">
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-charcoal/30 group-hover:bg-charcoal/50 transition-colors duration-500" />
              </div>

              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-8">
                <span className="text-white/70 text-sm tracking-wide mb-2">
                  {collection.count} Fragrances
                </span>
                <h3 className="font-serif text-3xl lg:text-4xl text-white mb-2">
                  {collection.name}
                </h3>
                <p className="text-white/80 mb-4">{collection.description}</p>
                <span className="inline-flex items-center gap-2 text-white text-sm tracking-widest uppercase">
                  Explore
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2"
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
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Collections;