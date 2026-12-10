import React, { useState, useEffect } from 'react';

// Array of background image paths from the public folder
const images = [
  '/1.jpg',
  '/2.jpeg',
  '/3.jpeg',
  '/4.jpg',
  '/5.jpeg',
];

// Time (in milliseconds) for the image to display before transitioning
const DISPLAY_DURATION = 6000; // 6 seconds
// Time (in milliseconds) for the fade transition
const FADE_DURATION = 1000; // 1 second

const BackgroundSlider = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    // 1. Set up the interval for image transitions
    const interval = setInterval(() => {
      // Simply cycle the index. CSS handles the transition duration.
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, DISPLAY_DURATION + FADE_DURATION); // Wait for display duration + fade time before starting the next cycle

    // Clean up the main interval
    return () => clearInterval(interval);
  }, []);

  return (
    // The images will live here. We ensure they have a low z-index.
    <div className="fixed inset-0 overflow-hidden -z-20"> 
      {images.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-[${FADE_DURATION}ms]`}
          style={{
            backgroundImage: `url(${image})`,
            // Set opacity to 1 if it's the current image, otherwise 0.
            opacity: index === currentImageIndex ? 1 : 0, 
          }}
        />
      ))}
    </div>
  );
};

export default BackgroundSlider;