import { useState, useEffect } from 'react';
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  onSnapshot,
  orderBy,
  Timestamp
} from 'firebase/firestore';
import { firestore } from './firebase';

// Custom hook for CRUD operations on notes
export const useNotes = (userId) => {
  const [notes, setNotes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Real-time listener for notes
  useEffect(() => {
    if (!userId) {
      setNotes([]);
      return;
    }

    setIsLoading(true);
    const notesRef = collection(firestore, 'notes');
    const q = query(
      notesRef,
      where('userId', '==', userId),
      orderBy('updatedAt', 'desc')
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const notesList = [];
        snapshot.forEach((doc) => {
          notesList.push({ id: doc.id, ...doc.data() });
        });
        setNotes(notesList);
        setIsLoading(false);
      },
      (err) => {
        setError(err.message);
        setIsLoading(false);
      }
    );

    return unsubscribe;
  }, [userId]);

  const addNote = async (title, content, imageUrl = null) => {
    try {
      setError(null);
      const newNote = {
        userId,
        title,
        content,
        imageUrl,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      };
      const docRef = await addDoc(collection(firestore, 'notes'), newNote);
      return docRef.id;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateNote = async (noteId, updates) => {
    try {
      setError(null);
      const noteRef = doc(firestore, 'notes', noteId);
      await updateDoc(noteRef, {
        ...updates,
        updatedAt: Timestamp.now()
      });
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteNote = async (noteId) => {
    try {
      setError(null);
      await deleteDoc(doc(firestore, 'notes', noteId));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return {
    notes,
    isLoading,
    error,
    addNote,
    updateNote,
    deleteNote
  };
};
