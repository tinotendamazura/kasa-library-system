import React, { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore'; 
import { db } from '../../firebase/config';
import { recordNewLoan, markBookReturned } from '../../services/loanService';
import LoanForm from './LoanForm';
import { Fade } from 'react-awesome-reveal';

const LoanManagement = () => {
  const [loans, setLoans] = useState([]);
  const [books, setBooks] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [showLoanForm, setShowLoanForm] = useState(false);
  const [activeTab, setActiveTab] = useState('onLoan'); 
  
  const LOAN_PERIOD_DAYS = 20;

  useEffect(() => {
    const booksUnsubscribe = onSnapshot(query(collection(db, "books"), where("isArchived", "==", false)), (snapshot) => {
      setBooks(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    const loansUnsubscribe = onSnapshot(collection(db, "loans"), (snapshot) => {
      const allLoans = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setLoans(allLoans.sort((a, b) => b.borrowDate.toDate() - a.borrowDate.toDate()));
      setLoading(false);
    }, (error) => {
      console.error("Error fetching loans:", error);
      setLoading(false);
    });

    return () => {
      booksUnsubscribe();
      loansUnsubscribe();
    };
  }, []);

  const onLoan = loans.filter(loan => loan.status === 'ON_LOAN');
  const returned = loans.filter(loan => loan.status === 'RETURNED');

  const getLoanStatus = (loan) => {
    if (loan.status === 'RETURNED') return 'Returned';
    const dueDate = loan.dueDate.toDate();
    const daysOverdue = Math.floor((new Date() - dueDate) / (1000 * 60 * 60 * 24));
    
    if (daysOverdue > 0) {
      return `OVERDUE BY ${daysOverdue} DAYS`;
    } else {
      const daysLeft = Math.ceil((dueDate - new Date()) / (1000 * 60 * 60 * 24));
      return `${daysLeft} DAYS LEFT`;
    }
  };

  const handleMarkReturned = async (loan) => {
    if (window.confirm(`Are you sure the book "${loan.bookTitle}" has been returned by ${loan.borrowerName}?`)) {
      try {
        await markBookReturned(loan);
        alert('Book successfully marked as returned and stock updated!');
      } catch (error) {
        console.error("Error marking return:", error);
        alert('Failed to mark book as returned.');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20 bg-neutral-50 rounded-3xl border border-neutral-200/70">
        <div className="animate-pulse text-neutral-400 font-medium tracking-widest text-[10px] uppercase">
          Loading Loan Records...
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-neutral-200/70 shadow-sm overflow-hidden">
      {/* Header Section */}
      <div className="p-6 md:p-8 border-b border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-4 bg-neutral-50/50">
        <div className="space-y-1 text-center md:text-left">
          <p className="text-[10px] font-bold tracking-[0.2em] text-neutral-400 uppercase">Circulation</p>
          <h3 className="text-2xl font-semibold text-neutral-900 tracking-tight uppercase">Loan Tracking</h3>
        </div>
        <button
          onClick={() => setShowLoanForm(true)}
          className="px-8 py-3 bg-neutral-900 text-white rounded-full text-xs font-bold uppercase tracking-widest shadow-sm hover:shadow-xl hover:-translate-y-[1px] transition-all duration-300"
        >
          + Record New Loan
        </button>
      </div>

      {/* Loan Form (Modal) */}
      {showLoanForm && (
        <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm overflow-y-auto h-full w-full flex items-center justify-center z-[100] p-4">
          <Fade triggerOnce className="w-full max-w-xl">
            <div className="relative mx-auto p-8 border border-neutral-200 w-full shadow-2xl rounded-3xl bg-white">
              <button
                onClick={() => setShowLoanForm(false)}
                className="absolute top-4 right-6 text-neutral-400 hover:text-neutral-900 text-3xl font-light transition-colors"
              >
                &times;
              </button>
              <LoanForm 
                  books={books} 
                  LOAN_PERIOD_DAYS={LOAN_PERIOD_DAYS}
                  onComplete={() => setShowLoanForm(false)} 
              />
            </div>
          </Fade>
        </div>
      )}

      {/* Tabs */}
      <div className="flex bg-neutral-50/30 border-b border-neutral-100 px-6">
        <button
          onClick={() => setActiveTab('onLoan')}
          className={`py-4 px-6 text-[10px] font-bold tracking-[0.2em] uppercase transition-all relative ${
            activeTab === 'onLoan' ? 'text-neutral-900' : 'text-neutral-400 hover:text-neutral-600'
          }`}
        >
          Books On Loan ({onLoan.length})
          {activeTab === 'onLoan' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-neutral-900" />}
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`py-4 px-6 text-[10px] font-bold tracking-[0.2em] uppercase transition-all relative ${
            activeTab === 'history' ? 'text-neutral-900' : 'text-neutral-400 hover:text-neutral-600'
          }`}
        >
          Loan History ({returned.length})
          {activeTab === 'history' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-neutral-900" />}
        </button>
      </div>

      {/* Loan Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="bg-neutral-50/50 border-b border-neutral-200">
              <th className="px-6 py-4 text-left text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Book Title</th>
              <th className="px-6 py-4 text-left text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Borrower / Contact</th>
              <th className="px-6 py-4 text-left text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Date Taken</th>
              <th className="px-6 py-4 text-left text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Status / Due Date</th>
              {activeTab === 'onLoan' && (
                <th className="px-6 py-4 text-right text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Actions</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {(activeTab === 'onLoan' ? onLoan : returned).map((loan) => {
              const status = getLoanStatus(loan);
              return (
                <tr key={loan.id} className="hover:bg-neutral-50/50 transition-colors duration-200">
                  <td className="px-6 py-5 text-sm font-semibold text-neutral-900 tracking-tight uppercase">
                    {loan.bookTitle}
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-xs font-medium text-neutral-700 uppercase tracking-tight">{loan.borrowerName}</p>
                    <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">{loan.borrowerContact}</p>
                  </td>
                  <td className="px-6 py-5 text-xs text-neutral-500 font-medium">
                    {loan.borrowDate.toDate().toLocaleDateString()}
                  </td>
                  <td className="px-6 py-5">
                    {loan.status === 'ON_LOAN' ? (
                      <span className={`px-3 py-1 text-[9px] font-bold tracking-widest rounded-full border uppercase ${
                        status.startsWith('OVERDUE') 
                        ? 'text-red-500 bg-red-50 border-red-100' 
                        : 'text-neutral-600 bg-neutral-100 border-neutral-200'
                      }`}>
                        {status}
                      </span>
                    ) : (
                      <span className="px-3 py-1 text-[9px] font-bold tracking-widest text-neutral-900 bg-neutral-100 border border-neutral-200 rounded-full uppercase">
                        Returned: {loan.returnDate?.toDate().toLocaleDateString()}
                      </span>
                    )}
                  </td>
                  {activeTab === 'onLoan' && (
                    <td className="px-6 py-5 text-right">
                      <button 
                        onClick={() => handleMarkReturned(loan)}
                        className="text-[10px] font-bold uppercase tracking-widest text-neutral-900 bg-neutral-100 px-4 py-2 rounded-full border border-neutral-200 hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-all duration-300"
                      >
                        Mark Returned
                      </button>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Empty State Footer */}
      {(activeTab === 'onLoan' ? onLoan : returned).length === 0 && (
        <div className="p-20 text-center">
          <p className="text-neutral-400 text-xs font-medium italic">No active records found in this category.</p>
        </div>
      )}
    </div>
  );
};

export default LoanManagement;