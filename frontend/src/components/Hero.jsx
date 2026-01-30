// src/components/Hero.jsx
import React, { useState, useEffect, useCallback } from 'react';

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const slides = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=2048&auto=format&fit=crop',
      subtitle: 'New Collection',
      title: 'L\'Essence du Luxe',
      description: 'Discover the art of French perfumery with our exclusive new collection',
      cta: 'Explore Collection',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=2048&auto=format&fit=crop',
      subtitle: 'Signature Scent',
      title: 'Noir Absolu',
      description: 'A bold statement of elegance and mystery',
      cta: 'Discover Now',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?q=80&w=2048&auto=format&fit=crop',
      subtitle: 'Limited Edition',
      title: 'Rose Impériale',
      description: 'The essence of timeless femininity captured in a bottle',
      cta: 'Shop Now',
    },
  ];

  const goToSlide = useCallback((index) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide(index);
    setTimeout(() => setIsTransitioning(false), 800);
  }, [isTransitioning]);

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % slides.length);
  }, [currentSlide, slides.length, goToSlide]);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-charcoal/40" />
          </div>

          {/* Content */}
          <div className="relative z-20 h-full flex items-center">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
              <div className="max-w-2xl">
                <p
                  className={`text-champagne text-sm tracking-widest uppercase mb-4 transition-all duration-700 delay-200 ${
                    index === currentSlide
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4'
                  }`}
                >
                  {slide.subtitle}
                </p>
                <h1
                  className={`font-serif text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-tight transition-all duration-700 delay-300 ${
                    index === currentSlide
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4'
                  }`}
                >
                  {slide.title}
                </h1>
                <p
                  className={`text-white/80 text-lg md:text-xl mb-8 leading-relaxed transition-all duration-700 delay-400 ${
                    index === currentSlide
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4'
                  }`}
                >
                  {slide.description}
                </p>
                <a
                  href="#perfumes"
                  className={`inline-flex items-center gap-3 bg-white text-charcoal px-8 py-4 text-sm tracking-widest uppercase hover:bg-champagne hover:text-white transition-all duration-500 delay-500 ${
                    index === currentSlide
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4'
                  }`}
                >
                  {slide.cta}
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
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={() => goToSlide((currentSlide - 1 + slides.length) % slides.length)}
        className="absolute left-6 lg:left-12 top-1/2 -translate-y-1/2 z-30 w-12 h-12 border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-charcoal transition-all duration-300"
        aria-label="Previous slide"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 lg:right-12 top-1/2 -translate-y-1/2 z-30 w-12 h-12 border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-charcoal transition-all duration-300"
        aria-label="Next slide"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-0.5 transition-all duration-500 ${
              index === currentSlide
                ? 'w-12 bg-white'
                : 'w-6 bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 right-6 lg:right-12 z-30 hidden md:flex flex-col items-center gap-2 text-white/60">
        <span className="text-xs tracking-widest uppercase rotate-90 origin-center translate-y-8">
          Scroll
        </span>
        <div className="w-px h-16 bg-white/30 mt-12">
          <div className="w-full h-1/2 bg-white animate-pulse" />
        </div>
      </div>
    </section>
  );
}

export default Hero;