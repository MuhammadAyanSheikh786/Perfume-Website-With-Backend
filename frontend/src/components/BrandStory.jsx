// src/components/BrandStory.jsx
import React from 'react';

function BrandStory() {
  return (
    <section id="story" className="py-24 lg:py-32 bg-charcoal text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=1200&auto=format&fit=crop"
                alt="Perfume craftsmanship"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border border-champagne/30 hidden lg:block" />
            
            {/* Experience Badge */}
            <div className="absolute -bottom-8 left-8 lg:-left-8 bg-champagne text-charcoal p-8 text-center">
              <span className="font-serif text-4xl lg:text-5xl block">125</span>
              <span className="text-sm tracking-widest uppercase">Years of Excellence</span>
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:pl-8">
            <p className="text-champagne text-sm tracking-widest uppercase mb-4">
              Our Heritage
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight">
              The Art of French Perfumery
            </h2>
            <div className="space-y-6 text-white/70 text-lg leading-relaxed">
              <p>
                Since 1899, Maison Élysée has been crafting extraordinary fragrances 
                in the heart of Grasse, the perfume capital of the world. Our master 
                perfumers carry on a tradition of excellence, blending rare ingredients 
                with innovative techniques.
              </p>
              <p>
                Each creation is a testament to our unwavering commitment to quality, 
                using only the finest natural essences sourced from sustainable farms 
                across the globe. From the Bulgarian rose valleys to the sandalwood 
                forests of Mysore, we journey far to capture nature's most precious 
                scents.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-white/10">
              <div>
                <span className="font-serif text-3xl lg:text-4xl text-champagne block">47</span>
                <span className="text-sm text-white/60 tracking-wide">Master Perfumers</span>
              </div>
              <div>
                <span className="font-serif text-3xl lg:text-4xl text-champagne block">200+</span>
                <span className="text-sm text-white/60 tracking-wide">Unique Creations</span>
              </div>
              <div>
                <span className="font-serif text-3xl lg:text-4xl text-champagne block">85</span>
                <span className="text-sm text-white/60 tracking-wide">Countries</span>
              </div>
            </div>

            {/* CTA */}
            <a
              href="#about"
              className="inline-flex items-center gap-3 mt-12 text-champagne text-sm tracking-widest uppercase group"
            >
              Discover Our Story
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
        </div>
      </div>
    </section>
  );
}

export default BrandStory;