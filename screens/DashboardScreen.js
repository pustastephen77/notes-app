import React, { useState } from 'react';
import {
  View,
  SafeAreaView,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  Alert
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useAuthContext } from '../context/AuthContext';
import { useNotes } from '../services/notesHooks';
import NoteCard from '../components/NoteCard';
import LoadingSpinner from '../components/LoadingSpinner';

const DashboardScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const { user } = useAuthContext();
  const { notes, isLoading, deleteNote } = useNotes(user?.uid);
  const [refreshing, setRefreshing] = useState(false);

  const handleAddNote = () => {
    navigation.navigate('AddEditNote', { noteId: null });
  };

  const handleEditNote = (noteId) => {
    navigation.navigate('AddEditNote', { noteId });
  };

  const handleDeleteNote = (noteId, title) => {
    Alert.alert(
      'Delete Note',
      `Are you sure you want to delete "${title || 'Untitled'}"?`,
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Delete',
          onPress: async () => {
            try {
              await deleteNote(noteId);
            } catch (err) {
              Alert.alert('Error', 'Failed to delete note');
            }
          },
          style: 'destructive'
        }
      ]
    );
  };

  const handleNotePress = (note) => {
    navigation.navigate('NoteDetail', { note });
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  if (isLoading && notes.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          My Notes
        </Text>
        <TouchableOpacity onPress={handleAddNote} style={styles.addButton}>
          <Text style={[styles.addButtonText, { color: theme.colors.primary }]}>
            +
          </Text>
        </TouchableOpacity>
      </View>

      {notes.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
            No notes yet
          </Text>
          <Text style={[styles.emptySubtext, { color: theme.colors.textSecondary }]}>
            Create your first note by tapping the + button
          </Text>
        </View>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <NoteCard
              title={item.title}
              content={item.content}
              imageUrl={item.imageUrl}
              createdAt={item.createdAt}
              updatedAt={item.updatedAt}
              onPress={() => handleNotePress(item)}
              onEdit={() => handleEditNote(item.id)}
              onDelete={() => handleDeleteNote(item.id, item.title)}
            />
          )}
          contentContainerStyle={styles.listContent}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold'
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(46, 125, 50, 0.1)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  addButtonText: {
    fontSize: 28,
    fontWeight: 'bold'
  },
  listContent: {
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: 'center'
  }
});

export default DashboardScreen;
