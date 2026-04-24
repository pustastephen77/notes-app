import { useState } from 'react';
import {
  doc,
  setDoc,
  getDoc,
  updateDoc
} from 'firebase/firestore';
import { firestore } from './firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from './firebase';

// Custom hook for user profile operations
export const useUserProfile = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const createUserProfile = async (userId, email, displayName = '') => {
    try {
      setIsLoading(true);
      setError(null);
      const userRef = doc(firestore, 'users', userId);
      await setDoc(userRef, {
        email,
        displayName,
        photoURL: null,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const getUserProfile = async (userId) => {
    try {
      setIsLoading(true);
      setError(null);
      const userRef = doc(firestore, 'users', userId);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        return userSnap.data();
      }
      return null;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const updateUserProfile = async (userId, updates) => {
    try {
      setIsLoading(true);
      setError(null);
      const userRef = doc(firestore, 'users', userId);
      await updateDoc(userRef, {
        ...updates,
        updatedAt: new Date()
      });
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const uploadProfileImage = async (userId, imageUri) => {
    try {
      setIsLoading(true);
      setError(null);
      const fileName = `profile_${userId}.jpg`;
      const storageRef = ref(storage, `profiles/${fileName}`);
      
      const response = await fetch(imageUri);
      const blob = await response.blob();
      
      await uploadBytes(storageRef, blob);
      const downloadURL = await getDownloadURL(storageRef);
      
      await updateUserProfile(userId, { photoURL: downloadURL });
      return downloadURL;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isLoading,
    error,
    createUserProfile,
    getUserProfile,
    updateUserProfile,
    uploadProfileImage
  };
};
