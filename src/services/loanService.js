import { collection, doc, updateDoc, writeBatch, getDoc } from 'firebase/firestore'; // ADDED getDoc
import { db } from '../firebase/config';
import { addDays } from 'date-fns';

/**
 * Records a new loan and updates the corresponding book's copiesAvailable count.
 * @param {object} loanData - Data from the LoanForm.
 * @param {object} book - The book object being borrowed.
 * @param {number} LOAN_PERIOD_DAYS - The default loan duration.
 */
export const recordNewLoan = async (loanData, book, LOAN_PERIOD_DAYS) => {
    // 1. Calculate Due Date (20 days from now)
    const borrowDate = new Date();
    const dueDate = addDays(borrowDate, LOAN_PERIOD_DAYS);
    
    // Check if copies are available
    if (book.copiesAvailable <= 0) {
        throw new Error(`No available copies for "${book.title}".`);
    }

    // Use a Firestore Batch to ensure both the loan record and the book stock update happen together (atomicity)
    const batch = writeBatch(db);

    // 2. Create the new loan document data
    const newLoanRef = doc(collection(db, "loans"));
    batch.set(newLoanRef, {
        bookId: book.id,
        bookTitle: book.title, // Cache title for easy display
        borrowerName: loanData.borrowerName,
        borrowerContact: loanData.borrowerContact,
        borrowDate: borrowDate,
        dueDate: dueDate, // Stored as a Date object/Timestamp
        status: 'ON_LOAN',
        returnDate: null,
    });

    // 3. Update the book's availability count
    const bookRef = doc(db, "books", book.id);
    batch.update(bookRef, {
        copiesAvailable: book.copiesAvailable - 1, // Decrement available count
    });

    // Commit the batch operation
    await batch.commit();
};

/**
 * Marks a loan as returned and increments the book's copiesAvailable count.
 * @param {object} loan - The loan object to be updated.
 */
export const markBookReturned = async (loan) => {
    if (loan.status !== 'ON_LOAN') {
        throw new Error('This book is already marked as returned.');
    }
    
    // Get the current book details to ensure we can increment the count
    const bookRef = doc(db, "books", loan.bookId);
    const bookSnap = await getDoc(bookRef); // Need to fetch the current state of the book
    
    if (!bookSnap.exists()) {
        throw new Error('Associated book not found.');
    }
    
    const bookData = bookSnap.data();

    // Use a Firestore Batch for atomicity
    const batch = writeBatch(db);

    // 1. Update the loan document
    const loanRef = doc(db, "loans", loan.id);
    batch.update(loanRef, {
        status: 'RETURNED',
        returnDate: new Date(), // Use current date for return
    });

    // 2. Update the book's availability count (preventing over-increment)
    // Ensure we don't exceed the total copies
    const newCopiesAvailable = Math.min(bookData.copiesAvailable + 1, bookData.copiesTotal);
    
    batch.update(bookRef, {
        copiesAvailable: newCopiesAvailable, 
    });

    // Commit the batch operation
    await batch.commit();
};