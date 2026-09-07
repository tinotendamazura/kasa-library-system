import React, { useState, useEffect } from 'react';
import { ref, listAll, getDownloadURL } from 'firebase/storage';
import { storage } from '../firebase/config';
import { Fade } from 'react-awesome-reveal';

// Define the categories for the gallery
const GALLERY_CATEGORIES = [
  { id: 'Social_Sundays', name: 'Social Sundays' }, 
  { id: 'Lords_Supper', name: "Lord's Supper" }, 
  { id: 'Games', name: 'Games' }, 
  { id: 'Chewsday_Service', name: 'Chewsday Service' }, 
  { id: 'Sabbath_Shots', name: 'Sabbath Shots' }, 
  { id: 'Individual_Shots', name: 'Individual Shots' }, 
  { id: 'GYD_Shots', name: 'GYD Shots' },
  { id: 'Kasa_dinner', name: 'KASA Dinner' },
  {id: 'PCM_day', name: 'PCM Day'}
];

const isImage = (url) => /\.(jpe?g|png|gif|webp|svg)$/i.test(url);

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState(GALLERY_CATEGORIES[0].id);
  const [mediaItems, setMediaItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMedia = async () => {
      setLoading(true);
      setMediaItems([]);
      setError(null);
      const listRef = ref(storage, `kasa_gallery/${activeCategory}`);
      try {
        const res = await listAll(listRef);
        const urls = await Promise.all(
          res.items.map(async (itemRef) => {
            const url = await getDownloadURL(itemRef);
            return {
              url,
              name: itemRef.name,
              isImage: isImage(itemRef.name),
            };
          })
        );
        setMediaItems(urls);
      } catch (err) {
        console.error("Error fetching media:", err);
        setError("Failed to load media. Check Firebase Storage rules.");
      } finally {
        setLoading(false);
      }
    };
    fetchMedia();
  }, [activeCategory]);
  
  const handleDownload = (url, name) => {
      const link = document.createElement('a');
      link.href = url;
      link.download = name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  };

  const currentCategoryName = GALLERY_CATEGORIES.find(c => c.id === activeCategory)?.name;

  return (
    <div className="bg-neutral-50 min-h-screen text-neutral-900 font-sans">
      
      {/* HERO / HEADER SECTION - Matching KasaHome Style */}
      <section className="bg-neutral-50 pt-12 md:pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Fade triggerOnce>
            <div className="flex items-center justify-center gap-6 text-xs uppercase text-neutral-500 tracking-widest mb-4">
              <span>MEMORIES</span>
              <span className="inline-block w-20 border-t border-neutral-300" aria-hidden="true" />
              <span>KASA MEDIA ARCHIVE</span>
            </div>

            <div className="text-center mb-10">
              <h2 className="font-extrabold text-4xl md:text-5xl lg:text-6xl leading-tight text-neutral-900 uppercase">
                Captured Moments
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-neutral-600 text-base">
                Explore the journey of our student community through our shared memories and highlights.
              </p>
            </div>

            {/* CATEGORY TABS - Styled like the Values cards/buttons */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {GALLERY_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-6 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-200 shadow-sm ${
                    activeCategory === category.id
                      ? 'bg-neutral-900 text-white translate-y-[-1px] shadow-md'
                      : 'bg-white text-neutral-600 border border-neutral-200 hover:bg-neutral-100'
                  }`}
                >
                  {category.name.toUpperCase()}
                </button>
              ))}
            </div>
          </Fade>
        </div>
      </section>

      {/* GALLERY GRID SECTION */}
      <section className="pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-2xl font-semibold text-neutral-900 uppercase tracking-tight">
              {currentCategoryName}
            </h3>
            <div className="flex-grow border-t border-neutral-200"></div>
          </div>

          {loading && (
            <div className="flex justify-center py-20">
              <div className="animate-pulse text-neutral-400 font-medium tracking-widest text-sm uppercase">Loading memories...</div>
            </div>
          )}
          
          {error && <div className="text-center text-red-500 py-10">{error}</div>}

          {!loading && mediaItems.length === 0 && (
            <div className="text-center py-20 bg-white rounded-2xl border border-neutral-200 shadow-sm">
              <p className="text-neutral-500 italic">No media found in this category yet.</p>
            </div>
          )}

          {/* Grid Layout - Matching Mission Section spacing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {mediaItems.map((item, index) => (
              <Fade key={index} direction="up" delay={index * 50} triggerOnce>
                <div className="group relative rounded-2xl bg-white border border-neutral-200/70 shadow-sm hover:shadow-xl hover:shadow-black/20 transform hover:-translate-y-1 transition duration-300 overflow-hidden">
                  
                  {/* Media Frame */}
                  <div className="aspect-[4/3] overflow-hidden bg-neutral-100">
                    {item.isImage ? (
                      <img
                        src={item.url}
                        alt={item.name}
                        className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <video 
                        src={item.url} 
                        className="w-full h-full object-cover" 
                      />
                    )}

                    {/* Button Overlay - Matching Button Styling from KasaHome */}
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={() => handleDownload(item.url, item.name)}
                        className="px-6 py-2 bg-white text-neutral-900 font-bold text-xs uppercase tracking-widest rounded-full shadow-sm hover:bg-neutral-100 transition"
                      >
                        Download {item.isImage ? 'Photo' : 'Video'}
                      </button>
                    </div>
                  </div>

                  {/* Caption Strip */}
                  <div className="p-4 border-t border-neutral-100 flex justify-between items-center">
                    <p className="text-[10px] font-semibold text-neutral-500 uppercase tracking-widest truncate max-w-[80%]">
                      {item.name}
                    </p>
                    <span className="text-[10px] text-neutral-300">KASA</span>
                  </div>
                </div>
              </Fade>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND - Matching the bottom strip of KasaHome */}
      <section className="bg-neutral-900 text-neutral-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <h3 className="text-xl font-semibold text-white mb-2 uppercase tracking-wide">Want to contribute?</h3>
              <p className="text-sm text-neutral-400">Share your captured KASA moments with us to be featured in the gallery.</p>
            </div>
            <button 
              onClick={() => window.location.href = 'mailto:kasa@email.com'}
              className="px-8 py-3 rounded-full bg-white text-neutral-900 font-bold text-xs uppercase tracking-widest shadow-sm hover:shadow-md hover:-translate-y-[1px] transition"
            >
              Submit Media
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Gallery;