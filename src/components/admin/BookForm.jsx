import React, { useState } from 'react';
import { collection, addDoc, updateDoc, doc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../../firebase/config';

// Receives an optional 'book' prop for editing
const BookForm = ({ book, onComplete }) => {
  const isEditing = !!book;
  
  const [formData, setFormData] = useState({
    title: book?.title || '',
    author: book?.author || '',
    description: book?.description || '',
    copiesTotal: book?.copiesTotal || 1,
    copiesAvailable: book?.copiesAvailable || 1,
    isArchived: book?.isArchived || false,
    imageUrl: book?.imageUrl || '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : (name.startsWith('copies') ? Number(value) : value),
    }));
  };
  
  const handleImageChange = (e) => {
      setImageFile(e.target.files[0]);
  };

  const uploadImage = async () => {
    if (!imageFile) return formData.imageUrl;

    const storageRef = ref(storage, `book_covers/${Date.now()}-${imageFile.name}`);
    const snapshot = await uploadBytes(storageRef, imageFile);
    return await getDownloadURL(snapshot.ref);
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      // 1. Upload Image (only if a new file is selected)
      let finalImageUrl = formData.imageUrl;
      if (imageFile) {
        finalImageUrl = await uploadImage();
      }

      const bookData = {
        ...formData,
        imageUrl: finalImageUrl,
      };

      // 2. Add or Update Firestore Document
      if (isEditing) {
        // Update existing book
        const bookRef = doc(db, "books", book.id);
        await updateDoc(bookRef, bookData);
        alert('Book updated successfully!');
      } else {
        // Add new book
        // Ensure copiesAvailable is set to copiesTotal for a new book
        bookData.copiesAvailable = bookData.copiesTotal; 
        
        await addDoc(collection(db, "books"), bookData);
        alert('Book added successfully!');
        
        // Clear form after adding
        setFormData({ title: '', author: '', description: '', copiesTotal: 1, copiesAvailable: 1, isArchived: false, imageUrl: '' });
        setImageFile(null);
      }
      
      onComplete && onComplete(); // Execute callback (e.g., close modal)
      
    } catch (err) {
      console.error("Error saving book:", err);
      setError("Failed to save book. Please check the console.");
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="bg-white">
      <div className="mb-8">
        <p className="text-[10px] font-bold tracking-[0.2em] text-neutral-400 uppercase mb-2">Editor</p>
        <h2 className="text-3xl font-semibold text-neutral-900 tracking-tight uppercase">
          {isEditing ? 'Edit Book Details' : 'Add New Book'}
        </h2>
      </div>
      
      {error && (
        <div className="bg-red-50 border border-red-100 p-4 rounded-xl mb-6">
          <p className="text-red-500 text-xs font-bold tracking-wide uppercase">{error}</p>
        </div>
      )}

      {/* Title and Author */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-[10px] font-bold tracking-widest text-neutral-500 uppercase mb-2">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-3 px-4 text-neutral-900 text-sm focus:outline-none focus:border-neutral-900 transition-colors"
            placeholder="Enter book title"
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold tracking-widest text-neutral-500 uppercase mb-2">Author</label>
          <input
            type="text"
            name="author"
            value={formData.author}
            onChange={handleChange}
            required
            className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-3 px-4 text-neutral-900 text-sm focus:outline-none focus:border-neutral-900 transition-colors"
            placeholder="Enter author name"
          />
        </div>
      </div>

      {/* Description */}
      <div className="mb-6">
        <label className="block text-[10px] font-bold tracking-widest text-neutral-500 uppercase mb-2">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          required
          className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-3 px-4 text-neutral-900 text-sm focus:outline-none focus:border-neutral-900 transition-colors resize-none"
          placeholder="Write a brief overview..."
        ></textarea>
      </div>

      {/* Copies and Image Upload */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div>
          <label className="block text-[10px] font-bold tracking-widest text-neutral-500 uppercase mb-2">Total Copies</label>
          <input
            type="number"
            name="copiesTotal"
            value={formData.copiesTotal}
            onChange={handleChange}
            min="1"
            required
            className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-3 px-4 text-neutral-900 text-sm focus:outline-none focus:border-neutral-900 transition-colors"
          />
        </div>
        
        {isEditing && (
             <div>
                <label className="block text-[10px] font-bold tracking-widest text-neutral-500 uppercase mb-2">Copies Available</label>
                <input
                    type="number"
                    name="copiesAvailable"
                    value={formData.copiesAvailable}
                    onChange={handleChange}
                    min="0"
                    max={formData.copiesTotal}
                    required
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-3 px-4 text-neutral-900 text-sm focus:outline-none focus:border-neutral-900 transition-colors"
                />
            </div>
        )}

        <div>
          <label className="block text-[10px] font-bold tracking-widest text-neutral-500 uppercase mb-2">Cover Photo</label>
          <input
            type="file"
            onChange={handleImageChange}
            accept="image/*"
            className="w-full text-[10px] font-bold text-neutral-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-[10px] file:font-bold file:uppercase file:tracking-widest file:bg-neutral-900 file:text-white hover:file:bg-neutral-700 cursor-pointer"
          />
          {formData.imageUrl && (
             <p className='text-[9px] font-medium text-neutral-400 mt-2 uppercase tracking-wide'>Current image exists. Replace if needed.</p>
          )}
        </div>
      </div>
      
      {/* Is Archived */}
      <div className="mb-8 p-4 bg-neutral-50 border border-neutral-200 rounded-2xl">
          <label className="flex items-center space-x-3 cursor-pointer">
              <input
                  type="checkbox"
                  name="isArchived"
                  checked={formData.isArchived}
                  onChange={handleChange}
                  className="form-checkbox h-5 w-5 text-neutral-900 rounded border-neutral-300 focus:ring-0"
              />
              <span className="text-neutral-900 text-xs font-bold uppercase tracking-widest">Archive Book (Hide from Catalog)</span>
          </label>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-neutral-900 text-white font-bold text-xs uppercase tracking-[0.2em] py-4 rounded-full shadow-sm hover:shadow-xl hover:-translate-y-[1px] transition-all duration-300 disabled:bg-neutral-400 disabled:translate-y-0 disabled:shadow-none"
      >
        {loading ? 'Saving...' : (isEditing ? 'Update Book' : 'Add Book')}
      </button>
    </form>
  );
};

export default BookForm;