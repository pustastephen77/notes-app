import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from './firebase';

// Custom hook for image upload operations
export const useImageUpload = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState(null);

  const pickImage = async () => {
    try {
      setError(null);
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        setError('Permission to access media library was denied');
        return null;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8
      });

      if (!result.canceled) {
        return result.assets[0].uri;
      }
      return null;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const uploadNoteImage = async (noteId, imageUri) => {
    try {
      setIsUploading(true);
      setError(null);
      
      const fileName = `note_${noteId}_${Date.now()}.jpg`;
      const storageRef = ref(storage, `notes/${fileName}`);
      
      const response = await fetch(imageUri);
      const blob = await response.blob();
      
      await uploadBytes(storageRef, blob);
      const downloadURL = await getDownloadURL(storageRef);
      
      return downloadURL;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsUploading(false);
    }
  };

  return {
    isUploading,
    error,
    pickImage,
    uploadNoteImage
  };
};
