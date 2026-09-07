import React from 'react';

const ImageModal = ({ imageUrl, altText, onClose }) => {
  if (!imageUrl) return null;

  return (
    // Fixed overlay covering the entire viewport
    <div 
      className="fixed inset-0 z-[100] bg-black bg-opacity-70 flex items-center justify-center p-4 cursor-pointer"
      onClick={onClose} // Closes modal when clicking anywhere on the overlay
    >
      <div 
        className="relative max-w-lg max-h-full overflow-auto"
        onClick={(e) => e.stopPropagation()} // Prevents closing when clicking on the image content
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white text-3xl font-bold p-2 z-10 hover:text-red-400 transition"
          aria-label="Close"
        >
          &times;
        </button>

        {/* The Image */}
        <img
          src={imageUrl}
          alt={altText}
          className="max-w-full max-h-[90vh] h-auto rounded-lg shadow-2xl border-4 border-white"
        />
        
        {/* Caption */}
        <p className="text-white text-center mt-3 text-lg font-semibold">
            {altText}
        </p>
      </div>
    </div>
  );
};

export default ImageModal;