import React, { useState, useEffect } from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useAuthContext } from '../context/AuthContext';
import { useNotes } from '../services/notesHooks';
import { useImageUpload } from '../services/imageUploadHooks';
import Input from '../components/Input';
import Button from '../components/Button';
import ErrorMessage from '../components/ErrorMessage';

const AddEditNoteScreen = ({ route, navigation }) => {
  const { theme } = useTheme();
  const { user } = useAuthContext();
  const { addNote, updateNote, notes } = useNotes(user?.uid);
  const { pickImage, uploadNoteImage, isUploading, error: uploadError } = useImageUpload();

  const noteId = route.params?.noteId;
  const isEditing = !!noteId;
  const currentNote = isEditing ? notes.find(n => n.id === noteId) : null;

  const [title, setTitle] = useState(currentNote?.title || '');
  const [content, setContent] = useState(currentNote?.content || '');
  const [imageUrl, setImageUrl] = useState(currentNote?.imageUrl || null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const validateForm = () => {
    if (!title.trim() && !content.trim()) {
      setError('Please enter a title or content');
      return false;
    }
    return true;
  };

  const handlePickImage = async () => {
    try {
      setError('');
      const uri = await pickImage();
      if (uri) {
        setImageUrl(uri);
      }
    } catch (err) {
      setError('Failed to pick image');
    }
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      setError('');

      let finalImageUrl = imageUrl;

      // If a new image was picked (and it's not the old URL), upload it
      if (imageUrl && !imageUrl.startsWith('http')) {
        finalImageUrl = await uploadNoteImage(noteId || 'new', imageUrl);
      }

      if (isEditing) {
        await updateNote(noteId, {
          title: title.trim() || 'Untitled',
          content: content.trim(),
          imageUrl: finalImageUrl
        });
        Alert.alert('Success', 'Note updated successfully');
      } else {
        await addNote(
          title.trim() || 'Untitled',
          content.trim(),
          finalImageUrl
        );
        Alert.alert('Success', 'Note created successfully');
      }

      navigation.goBack();
    } catch (err) {
      setError(err.message || 'Failed to save note');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveImage = () => {
    setImageUrl(null);
  };

  const handleCancel = () => {
    if ((title.trim() || content.trim()) && (title !== currentNote?.title || content !== currentNote?.content)) {
      Alert.alert(
        'Discard Changes?',
        'You have unsaved changes. Are you sure you want to discard them?',
        [
          { text: 'Keep Editing', onPress: () => {} },
          {
            text: 'Discard',
            onPress: () => navigation.goBack(),
            style: 'destructive'
          }
        ]
      );
    } else {
      navigation.goBack();
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleCancel}>
          <Text style={[styles.cancelButton, { color: theme.colors.primary }]}>
            Cancel
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.content}>
        {(error || uploadError) && (
          <ErrorMessage
            message={error || uploadError}
            onDismiss={() => setError('')}
          />
        )}

        {imageUrl && (
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: imageUrl }}
              style={styles.image}
            />
            <TouchableOpacity
              style={[styles.removeImageButton, { backgroundColor: theme.colors.error }]}
              onPress={handleRemoveImage}
            >
              <Text style={styles.removeImageText}>Remove Image</Text>
            </TouchableOpacity>
          </View>
        )}

        <Button
          title={imageUrl ? 'Change Image' : 'Add Image'}
          onPress={handlePickImage}
          variant="secondary"
          disabled={isUploading}
          style={styles.imageButton}
        />

        <Input
          label="Title"
          placeholder="Enter note title"
          value={title}
          onChangeText={setTitle}
        />

        <Input
          label="Content"
          placeholder="Write your note here..."
          value={content}
          onChangeText={setContent}
          multiline
          numberOfLines={10}
        />

        <Button
          title={isEditing ? 'Update Note' : 'Create Note'}
          onPress={handleSave}
          isLoading={isLoading || isUploading}
          style={styles.saveButton}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)'
  },
  cancelButton: {
    fontSize: 16,
    fontWeight: '600'
  },
  content: {
    flex: 1,
    padding: 20
  },
  imageContainer: {
    marginBottom: 16,
    alignItems: 'center'
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 8
  },
  removeImageButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6
  },
  removeImageText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 12
  },
  imageButton: {
    marginBottom: 16
  },
  saveButton: {
    marginTop: 16,
    marginBottom: 20
  }
});

export default AddEditNoteScreen;
