import { useEffect, useMemo, useState } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { getCreatedTimes, orderBooks, toBook } from '../../services/libraryService';

// Live list of the books that are not archived, so stock changes show straight away
export const useBooks = () => {
  const [state, setState] = useState({ books: [], loading: true, failed: false });
  const [createdTimes, setCreatedTimes] = useState(null);

  useEffect(() => {
    const available = query(collection(db, 'books'), where('isArchived', '==', false));
    return onSnapshot(
      available,
      (snapshot) => {
        setState({ books: snapshot.docs.map((doc) => toBook(doc.id, doc.data())), loading: false, failed: false });
      },
      (error) => {
        console.error('Error fetching books:', error);
        setState({ books: [], loading: false, failed: true });
      },
    );
  }, []);

  // Asked again when books are added, so a new book gets its date
  const count = state.books.length;
  useEffect(() => {
    let active = true;
    getCreatedTimes().then((times) => active && setCreatedTimes(times));
    return () => {
      active = false;
    };
  }, [count]);

  const books = useMemo(() => orderBooks(state.books, createdTimes || {}), [state.books, createdTimes]);

  return { books, loading: state.loading || createdTimes === null, failed: state.failed };
};
