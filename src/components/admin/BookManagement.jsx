import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, doc, deleteDoc } from 'firebase/firestore';
import { db } from '../../firebase/config';
import BookForm from './BookForm';
import { Fade } from 'react-awesome-reveal';

const BookManagement = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [bookToEdit, setBookToEdit] = useState(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "books"), (snapshot) => {
      const booksData = [];
      snapshot.forEach((doc) => {
        booksData.push({ id: doc.id, ...doc.data() });
      });
      setBooks(booksData.sort((a, b) => a.title.localeCompare(b.title)));
      setLoading(false);
    }, (err) => {
        console.error("Error fetching books for admin:", err);
        setLoading(false);
    });

    return () => unsubscribe();
  }, []);
  
  const handleDelete = async (bookId, bookTitle) => {
    if (window.confirm(`Are you sure you want to permanently delete the book: ${bookTitle}?`)) {
      try {
        await deleteDoc(doc(db, "books", bookId));
        alert('Book deleted successfully!');
      } catch (error) {
        console.error("Error deleting book:", error);
        alert('Failed to delete book.');
      }
    }
  };
  
  const handleEdit = (book) => {
      setBookToEdit(book);
      setShowAddForm(true);
  };
  
  const handleFormClose = () => {
      setShowAddForm(false);
      setBookToEdit(null);
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20 bg-neutral-50 rounded-3xl border border-neutral-200/70">
        <div className="animate-pulse text-neutral-400 font-medium tracking-widest text-[10px] uppercase">
          Loading Book List...
        </div>
      </div>
    );
  }
  
  if (showAddForm) {
    return (
        <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm overflow-y-auto h-full w-full flex items-center justify-center z-[100] p-4">
            <Fade triggerOnce className="w-full max-w-2xl">
              <div className="relative mx-auto p-8 border border-neutral-200 w-full shadow-2xl rounded-3xl bg-white">
                  <button
                      onClick={handleFormClose}
                      className="absolute top-4 right-6 text-neutral-400 hover:text-neutral-900 text-3xl font-light transition-colors"
                  >
                      &times;
                  </button>
                  <BookForm 
                      book={bookToEdit} 
                      onComplete={handleFormClose} 
                  />
              </div>
            </Fade>
        </div>
    )
  }

  return (
    <div className="bg-white rounded-3xl border border-neutral-200/70 shadow-sm overflow-hidden">
      {/* Header Section */}
      <div className="p-6 md:p-8 border-b border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-4 bg-neutral-50/50">
        <div className="space-y-1 text-center md:text-left">
          <p className="text-[10px] font-bold tracking-[0.2em] text-neutral-400 uppercase">Inventory</p>
          <h3 className="text-2xl font-semibold text-neutral-900 tracking-tight uppercase">All Books ({books.length})</h3>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="px-8 py-3 bg-neutral-900 text-white rounded-full text-xs font-bold uppercase tracking-widest shadow-sm hover:shadow-xl hover:-translate-y-[1px] transition-all duration-300"
        >
          + Add New Book
        </button>
      </div>
      
      {/* Book List Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="bg-neutral-50 border-b border-neutral-200">
              <th className="px-6 py-4 text-left text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Title</th>
              <th className="px-6 py-4 text-left text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Author</th>
              <th className="px-6 py-4 text-center text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Total</th>
              <th className="px-6 py-4 text-center text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Available</th>
              <th className="px-6 py-4 text-left text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Status</th>
              <th className="px-6 py-4 text-right text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {books.map((book) => (
              <tr key={book.id} className="hover:bg-neutral-50/80 transition-colors duration-200">
                <td className="px-6 py-5 text-sm font-semibold text-neutral-900 tracking-tight uppercase">
                  {book.title}
                </td>
                <td className="px-6 py-5 text-xs text-neutral-600 font-medium">
                  {book.author}
                </td>
                <td className="px-6 py-5 text-sm text-center font-medium text-neutral-500">
                  {book.copiesTotal}
                </td>
                <td className="px-6 py-5 text-sm text-center">
                  <span className={`font-bold ${book.copiesAvailable > 0 ? 'text-neutral-900' : 'text-red-500'}`}>
                    {book.copiesAvailable}
                  </span>
                </td>
                <td className="px-6 py-5">
                   {book.isArchived ? (
                       <span className="px-3 py-1 text-[9px] font-bold tracking-widest text-red-500 bg-red-50 border border-red-100 rounded-full uppercase">
                           Archived
                       </span>
                   ) : (
                       <span className="px-3 py-1 text-[9px] font-bold tracking-widest text-neutral-900 bg-neutral-100 border border-neutral-200 rounded-full uppercase">
                           Active
                       </span>
                   )}
                </td>
                <td className="px-6 py-5 text-right space-x-4">
                  <button 
                    onClick={() => handleEdit(book)}
                    className="text-[10px] font-bold uppercase tracking-widest text-neutral-900 hover:text-neutral-500 transition-colors"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(book.id, book.title)}
                    className="text-[10px] font-bold uppercase tracking-widest text-red-500 hover:text-red-700 transition-colors"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State Footer */}
      {books.length === 0 && (
        <div className="p-20 text-center">
          <p className="text-neutral-400 text-xs font-medium italic">No books found in the collection.</p>
        </div>
      )}
    </div>
  );
};

export default BookManagement;