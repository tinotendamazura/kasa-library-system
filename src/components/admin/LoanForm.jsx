import React, { useState } from 'react';
import { recordNewLoan } from '../../services/loanService';

const LoanForm = ({ books, LOAN_PERIOD_DAYS, onComplete }) => {
  const [formData, setFormData] = useState({
    bookId: '',
    borrowerName: '',
    borrowerContact: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const availableBooks = books.filter(b => b.copiesAvailable > 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    if (!formData.bookId) {
        setError("Please select a book.");
        setLoading(false);
        return;
    }

    const selectedBook = books.find(b => b.id === formData.bookId);
    
    if (!selectedBook || selectedBook.copiesAvailable <= 0) {
        setError(`Selected book "${selectedBook?.title || 'Book'}" is not available.`);
        setLoading(false);
        return;
    }

    try {
      await recordNewLoan(formData, selectedBook, LOAN_PERIOD_DAYS);
      alert(`Loan recorded successfully! Due in ${LOAN_PERIOD_DAYS} days.`);
      onComplete();
    } catch (err) {
      console.error("Loan Recording Error:", err);
      setError(err.message || "Failed to record loan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white">
      <div className="mb-8">
        <p className="text-[10px] font-bold tracking-[0.2em] text-neutral-400 uppercase mb-2">Lending</p>
        <h2 className="text-3xl font-semibold text-neutral-900 tracking-tight uppercase">
          Record New Loan
        </h2>
      </div>
      
      {error && (
        <div className="bg-red-50 border border-red-100 p-4 rounded-xl mb-6">
          <p className="text-red-500 text-xs font-bold tracking-wide uppercase">{error}</p>
        </div>
      )}

      {/* Book Selection */}
      <div className="mb-6">
        <label className="block text-[10px] font-bold tracking-widest text-neutral-500 uppercase mb-2" htmlFor="bookId">
          Select Book (Available: {availableBooks.length})
        </label>
        <div className="relative">
          <select
            name="bookId"
            id="bookId"
            value={formData.bookId}
            onChange={handleChange}
            required
            className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-3 px-4 text-neutral-900 text-sm focus:outline-none focus:border-neutral-900 transition-colors appearance-none cursor-pointer"
          >
            <option value="">-- Select a Book --</option>
            {availableBooks.map(book => (
              <option key={book.id} value={book.id}>
                {book.title} ({book.author}) — {book.copiesAvailable} Left
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-neutral-400">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
          </div>
        </div>
        {formData.bookId && (
            <p className='text-[9px] font-medium text-neutral-400 mt-2 uppercase tracking-wide'>
              Standard Loan Period: {LOAN_PERIOD_DAYS} days.
            </p>
        )}
      </div>

      {/* Borrower Name */}
      <div className="mb-6">
        <label className="block text-[10px] font-bold tracking-widest text-neutral-500 uppercase mb-2" htmlFor="borrowerName">
          Borrower's Full Name
        </label>
        <input
          type="text"
          name="borrowerName"
          id="borrowerName"
          value={formData.borrowerName}
          onChange={handleChange}
          required
          placeholder="e.g. John Doe"
          className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-3 px-4 text-neutral-900 text-sm focus:outline-none focus:border-neutral-900 transition-colors"
        />
      </div>

      {/* Borrower Contact (WhatsApp/Phone) */}
      <div className="mb-8">
        <label className="block text-[10px] font-bold tracking-widest text-neutral-500 uppercase mb-2" htmlFor="borrowerContact">
          Contact (WhatsApp/Phone Number)
        </label>
        <input
          type="text"
          name="borrowerContact"
          id="borrowerContact"
          value={formData.borrowerContact}
          onChange={handleChange}
          required
          placeholder="+91 XXXXX XXXXX"
          className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-3 px-4 text-neutral-900 text-sm focus:outline-none focus:border-neutral-900 transition-colors"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-neutral-900 text-white font-bold text-xs uppercase tracking-[0.2em] py-4 rounded-full shadow-sm hover:shadow-xl hover:-translate-y-[1px] transition-all duration-300 disabled:bg-neutral-400 disabled:translate-y-0 disabled:shadow-none"
      >
        {loading ? 'Recording Loan...' : 'Record Loan'}
      </button>
    </form>
  );
};

export default LoanForm;