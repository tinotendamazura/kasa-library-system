import React, { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/config';
import ImageModal from './ImageModal';
import { Fade } from 'react-awesome-reveal';

// WhatsApp Configuration
const WHATSAPP_NUMBER = "+919133983654"; 
const BASE_WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20KASA%20Librarian,%20I%20would%20like%20to%20borrow%20the%20book:%20`;

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedImage, setExpandedImage] = useState(null);

  useEffect(() => {
    const q = query(
      collection(db, "books"),
      where("isArchived", "==", false)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const booksData = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        booksData.push({ 
            id: doc.id, 
            ...data,
            copiesTotal: Number(data.copiesTotal || 0),
            copiesAvailable: Number(data.copiesAvailable || 0),
        });
      });
      
      setBooks(booksData);
      setLoading(false);
    }, 
    (err) => {
        console.error("Error fetching books:", err);
        setError("Failed to load books. Please try again later.");
        setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-pulse text-neutral-400 font-medium tracking-widest text-[10px] uppercase">
          Loading catalog...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center p-8 bg-white rounded-2xl border border-neutral-200">
        <p className="text-red-500 text-xs font-medium uppercase tracking-widest">{error}</p>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="text-center p-8 bg-white rounded-2xl border border-neutral-200">
        <p className="text-neutral-500 text-xs italic">The library catalog is currently empty.</p>
      </div>
    );
  }

  return (
    <>
      {/* Adjusted gap and grid sizing for a tighter look */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {books.map((book, index) => (
          <Fade key={book.id} direction="up" delay={index * 30} triggerOnce>
            <div className="bg-white rounded-xl border border-neutral-200/60 shadow-sm hover:shadow-lg hover:shadow-black/5 transform hover:-translate-y-1 transition duration-300 overflow-hidden flex flex-col h-full">
              
              {/* Reduced Image Height - fixed h-48 or h-56 makes it look more uniform */}
              <div className="h-48 md:h-52 overflow-hidden bg-neutral-100 relative group">
                  {book.imageUrl ? (
                      <img 
                          src={book.imageUrl} 
                          alt={book.title} 
                          onClick={() => setExpandedImage({ url: book.imageUrl, alt: book.title })}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 cursor-pointer" 
                      />
                  ) : (
                      <div className="w-full h-full flex items-center justify-center text-neutral-300 text-[9px] font-bold uppercase tracking-widest p-4">
                          No Image
                      </div>
                  )}
                  {/* Subtle View Overlay */}
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center justify-center">
                    <span className="text-white text-[9px] font-bold uppercase tracking-[0.2em] bg-black/30 px-3 py-1.5 rounded-full backdrop-blur-sm">
                      View
                    </span>
                  </div>
              </div>
              
              {/* Tightened Details Padding */}
              <div className="p-4 flex-grow flex flex-col">
                <div className="mb-2">
                  <p className="text-[9px] font-bold tracking-[0.15em] text-neutral-400 uppercase truncate">
                    {book.author}
                  </p>
                  <h3 className="text-sm font-bold text-neutral-900 leading-tight uppercase tracking-tight line-clamp-1">
                    {book.title}
                  </h3>
                </div>
                
                {/* Reduced description size/lines */}
                <p className="text-neutral-500 text-[11px] mb-4 line-clamp-2 leading-normal">
                    {book.description || 'No description provided.'}
                </p>

                {/* Compact Availability Row */}
                <div className="mt-auto flex justify-between items-center pt-3 border-t border-neutral-100">
                    <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">Stock</span>
                    <span className={`text-[11px] font-bold ${book.copiesAvailable > 0 ? 'text-neutral-900' : 'text-red-500'}`}>
                        {book.copiesAvailable} / {book.copiesTotal}
                    </span>
                </div>
              </div>
              
              {/* Compact Button Styling */}
              <div className="p-4 pt-0">
                <a
                    href={BASE_WHATSAPP_LINK + encodeURIComponent(book.title)} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full flex items-center justify-center py-2 px-3 rounded-full text-[9px] font-bold uppercase tracking-[0.15em] transition-all duration-300 ${
                        book.copiesAvailable > 0
                            ? 'bg-neutral-900 text-white hover:bg-neutral-700'
                            : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                    }`}
                    onClick={(e) => book.copiesAvailable === 0 && e.preventDefault()}
                >
                    Borrow via WhatsApp
                </a>
              </div>
            </div>
          </Fade>
        ))}
      </div>
      
      <ImageModal
        imageUrl={expandedImage?.url}
        altText={expandedImage?.alt}
        onClose={() => setExpandedImage(null)}
      />
    </>
  );
};

export default BookList;