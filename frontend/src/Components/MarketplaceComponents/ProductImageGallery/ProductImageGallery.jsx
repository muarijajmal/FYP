import React from "react";
import { useState } from "react";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import "./ProductImageGallery.css";

const ProductImageGallery = ({ images, productName }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const handlePrevious = () => {
    setSelectedImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };
  return (
    <>
      <div className="product-image-gallery">
        {/* Main Image */}
        <div className="main-image-container">
          <img
            src={images[selectedImage]}
            alt={`${productName} - Image ${selectedImage + 1}`}
            className={`main-image ${isZoomed ? "main-image-zoomed" : "main-image-normal"}`}
            onClick={() => setIsZoomed(!isZoomed)}
          />

          {/* Zoom Icon */}
          <button
            onClick={() => setIsZoomed(!isZoomed)}
            className="zoom-button"
          >
            <ZoomIn className="zoom-icon" />
          </button>

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={handlePrevious}
                className="nav-button nav-button-left"
              >
                <ChevronLeft className="nav-icon" />
              </button>
              <button
                onClick={handleNext}
                className="nav-button nav-button-right"
              >
                <ChevronRight className="nav-icon" />
              </button>
            </>
          )}

          {/* Image Counter */}
          {images.length > 1 && (
            <div className="image-counter">
              {selectedImage + 1} / {images.length}
            </div>
          )}
        </div>

        {/* Thumbnail Grid */}
        {images.length > 1 && (
          <div className="thumbnail-grid">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`thumbnail-button ${selectedImage === index ? "thumbnail-active" : ""}`}
              >
                <img
                  src={image}
                  alt={`${productName} - Thumbnail ${index + 1}`}
                  className="thumbnail-image"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export { ProductImageGallery };
