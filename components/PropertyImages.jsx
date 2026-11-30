"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const PropertyImages = ({ images = [] }) => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  // Handle keyboard navigation inside the lightbox (Arrow left, Arrow right, Escape)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIndex === null) return;
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "Escape") setSelectedIndex(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, handleNext, handlePrev]);

  if (!images || images.length === 0) return null;

  return (
    <>
      <section className="bg-blue-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-4">
          {/* Case 1: Single Image */}
          {images.length === 1 && (
            <button
              type="button"
              onClick={() => setSelectedIndex(0)}
              className="relative h-[450px] sm:h-[550px] w-full overflow-hidden rounded-2xl shadow-lg group focus:outline-none cursor-pointer text-left block"
            >
              <Image
                src={images[0]}
                alt="Property image"
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority
              />
            </button>
          )}

          {/* Case 2: Two Images */}
          {images.length === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {images.map((img, index) => (
                <button
                  type="button"
                  key={index}
                  onClick={() => setSelectedIndex(index)}
                  className="relative h-[350px] sm:h-[450px] overflow-hidden rounded-2xl shadow-md group focus:outline-none cursor-pointer text-left block w-full"
                >
                  <Image
                    src={img}
                    alt={`Property view ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority={index === 0}
                  />
                </button>
              ))}
            </div>
          )}

          {/* Case 3: 3+ Images Layout */}
          {images.length >= 3 && (
            <>
              {/* Main Showcase Grid (Top Section) */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Main Featured Image */}
                <button
                  type="button"
                  onClick={() => setSelectedIndex(0)}
                  className="lg:col-span-2 relative h-[350px] lg:h-[520px] overflow-hidden rounded-2xl shadow-md group focus:outline-none cursor-pointer text-left block w-full"
                >
                  <Image
                    src={images[0]}
                    alt="Property main view"
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                </button>

                {/* Side Stacked Images */}
                <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 lg:h-[520px]">
                  {images.slice(1, 3).map((img, index) => {
                    const actualIndex = index + 1;
                    return (
                      <button
                        type="button"
                        key={actualIndex}
                        onClick={() => setSelectedIndex(actualIndex)}
                        className="relative h-[170px] lg:h-[250px] overflow-hidden rounded-2xl shadow-md group focus:outline-none cursor-pointer text-left block w-full"
                      >
                        <Image
                          src={img}
                          alt={`Property view ${actualIndex + 1}`}
                          fill
                          sizes="(max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Images Grid: Displays all extra images (> 3) */}
              {images.length > 3 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 pt-2">
                  {images.slice(3).map((img, index) => {
                    const actualIndex = index + 3;
                    return (
                      <button
                        type="button"
                        key={actualIndex}
                        onClick={() => setSelectedIndex(actualIndex)}
                        className="relative h-[160px] sm:h-[200px] overflow-hidden rounded-xl shadow-sm group focus:outline-none cursor-pointer text-left block w-full"
                      >
                        <Image
                          src={img}
                          alt={`Property view ${actualIndex + 1}`}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Lightbox / Slideshow Modal */}
      {selectedIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 text-sm font-semibold bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-colors z-20 cursor-pointer"
          >
            ✕ Close
          </button>

          {/* Photo Counter */}
          <div className="absolute top-4 left-4 text-white/80 text-sm font-medium bg-black/40 px-3 py-1.5 rounded-full z-20">
            {selectedIndex + 1} / {images.length}
          </div>

          {/* Previous Arrow Button */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/25 p-3 rounded-full transition-colors z-20 cursor-pointer text-2xl"
              aria-label="Previous image"
            >
              &#10094;
            </button>
          )}

          {/* Expanded Image */}
          <div className="relative max-w-5xl w-full h-[80vh]">
            <Image
              src={images[selectedIndex]}
              alt={`Property image ${selectedIndex + 1}`}
              fill
              className="object-contain"
              priority
            />
          </div>

          {/* Next Arrow Button */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/25 p-3 rounded-full transition-colors z-20 cursor-pointer text-2xl"
              aria-label="Next image"
            >
              &#10095;
            </button>
          )}
        </div>
      )}
    </>
  );
};

export default PropertyImages;