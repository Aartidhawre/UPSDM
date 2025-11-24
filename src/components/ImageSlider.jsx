import ImageSlider1 from "../assets/ImageSlider1.jpg";
import ImageSlider2 from "../assets/ImageSlider2.jpg";
import ImageSlider3 from "../assets/ImageSlider3.jpg";
import ImageSlider4 from "../assets/ImageSlider4.jpg";

import { useState, useEffect } from "react";

const ImageSlider = () => {
  const images = [ImageSlider1, ImageSlider2, ImageSlider3, ImageSlider4];
  const [index, setIndex] = useState(0);

  // 🔄 Auto-slide effect (every 3 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  // ▶ Next image
  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  // ◀ Previous image
  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div style={{ position: "relative", textAlign: "center" }}>
      <img
        src={images[index]}
        alt="slider"
        style={{
          width: "100%",
          height: "300px",
          borderRadius: "10px",
          transition: "0.5s ease-in-out",
          objectFit: "cover",
        }}
      />

      {/* ◀ Left Button */}
      <button
        onClick={prevSlide}
        style={{
          position: "absolute",
          top: "50%",
          left: "20px",
          transform: "translateY(-50%)",
          background: "rgba(0,0,0,0.5)",
          color: "white",
          border: "none",
          borderRadius: "50%",
          width: "40px",
          height: "40px",
          cursor: "pointer",
          fontSize: "18px",
        }}
      >
        ◀
      </button>

      {/* ▶ Right Button */}
      <button
        onClick={nextSlide}
        style={{
          position: "absolute",
          top: "50%",
          right: "20px",
          transform: "translateY(-50%)",
          background: "rgba(0, 0, 0, 0.5)",
          color: "white",
          border: "none",
          borderRadius: "50%",
          width: "40px",
          height: "40px",
          cursor: "pointer",
          fontSize: "18px",
        }}
      >
        ▶
      </button>

      <p style={{ marginTop: "10px" }}>
        Image {index + 1} of {images.length}
      </p>
    </div>
  );
};

export default ImageSlider;