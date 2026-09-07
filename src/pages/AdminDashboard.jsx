import React, { useState } from 'react'; 
import { useAuth } from '../context/AuthContext';
import BookManagement from '../components/admin/BookManagement';
import LoanManagement from '../components/admin/LoanManagement'; 
import { Fade } from 'react-awesome-reveal';

const AdminDashboard = () => {
  const { isLibrarian } = useAuth();
  const [activeView, setActiveView] = useState('loans'); 
  
  if (!isLibrarian) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-neutral-50 text-center">
        <p className="text-[10px] font-bold tracking-[0.3em] text-red-500 uppercase mb-4">Security Alert</p>
        <h1 className="text-4xl font-extrabold text-neutral-900 uppercase tracking-tight">Access Denied</h1>
        <p className="text-neutral-600 mt-4 max-w-sm">You must be a verified librarian to view the administrative dashboard.</p>
        <button 
          onClick={() => window.location.href = '/'}
          className="mt-8 px-8 py-3 rounded-full border border-neutral-200 text-xs font-bold uppercase tracking-widest hover:bg-neutral-900 hover:text-white transition-all"
        >
          Return to Home
        </button>
      </div>
    );
  }

  return (
    <div className="bg-neutral-50 min-h-screen text-neutral-900 font-sans">
      
      {/* HEADER SECTION - Matching KasaHome/Library Style */}
      <section className="bg-neutral-50 pt-12 md:pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Fade triggerOnce>
            {/* Meta Header */}
            <div className="flex items-center justify-center gap-6 text-xs uppercase text-neutral-500 tracking-widest mb-4">
              <span>ADMINISTRATION</span>
              <span className="inline-block w-20 border-t border-neutral-300" aria-hidden="true" />
              <span>SYSTEM BACKEND</span>
            </div>

            <div className="text-center mb-10">
              <h1 className="font-extrabold text-4xl md:text-5xl lg:text-6xl leading-tight text-neutral-900 uppercase">
                Librarian Dashboard
              </h1>
            </div>

            {/* TAB NAVIGATION - Refined minimalist style */}
            <div className="flex justify-center border-b border-neutral-200 max-w-2xl mx-auto mb-12">
              <button
                onClick={() => setActiveView('loans')}
                className={`py-4 px-8 text-[10px] font-bold tracking-[0.2em] uppercase transition-all relative ${
                  activeView === 'loans' ? 'text-neutral-900' : 'text-neutral-400 hover:text-neutral-600'
                }`}
              >
                Loan Management
                {activeView === 'loans' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-neutral-900" />}
              </button>
              <button
                onClick={() => setActiveView('books')}
                className={`py-4 px-8 text-[10px] font-bold tracking-[0.2em] uppercase transition-all relative ${
                  activeView === 'books' ? 'text-neutral-900' : 'text-neutral-400 hover:text-neutral-600'
                }`}
              >
                Book Management
                {activeView === 'books' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-neutral-900" />}
              </button>
            </div>
          </Fade>
        </div>
      </section>

      {/* MAIN CONTENT AREA */}
      <main className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Fade key={activeView} triggerOnce duration={500}>
            <div className="min-h-[400px]">
              {activeView === 'loans' && <LoanManagement />}
              {activeView === 'books' && <BookManagement />}
            </div>
          </Fade>
        </div>
      </main>

      {/* FOOTER BAND */}
      <footer className="bg-neutral-900 py-8 text-center">
        <p className="text-[10px] font-semibold tracking-[0.3em] text-neutral-500 uppercase">
          KASA Internal Management System &copy; {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
};

export default AdminDashboard;