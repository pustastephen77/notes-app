import React from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import moment from 'moment';

const NoteDetailScreen = ({ route, navigation }) => {
  const { theme } = useTheme();
  const { note } = route.params;

  const formatDate = (date) => {
    if (!date) return '';
    if (date.toDate) {
      return moment(date.toDate()).format('MMM DD, YYYY [at] h:mm A');
    }
    return moment(date).format('MMM DD, YYYY [at] h:mm A');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={[styles.backButton, { color: theme.colors.primary }]}>
            ← Back
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('AddEditNote', { noteId: note.id })}>
          <Text style={[styles.editButton, { color: theme.colors.primary }]}>
            Edit
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.content}>
        {note.imageUrl && (
          <Image
            source={{ uri: note.imageUrl }}
            style={styles.image}
          />
        )}

        <Text style={[styles.title, { color: theme.colors.text }]}>
          {note.title || 'Untitled'}
        </Text>

        <Text style={[styles.date, { color: theme.colors.textSecondary }]}>
          Created: {formatDate(note.createdAt)}
        </Text>

        {note.updatedAt && (
          <Text style={[styles.date, { color: theme.colors.textSecondary }]}>
            Updated: {formatDate(note.updatedAt)}
          </Text>
        )}

        <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />

        <Text style={[styles.noteText, { color: theme.colors.text }]}>
          {note.content}
        </Text>
      </ScrollView>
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
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)'
  },
  backButton: {
    fontSize: 16,
    fontWeight: '600'
  },
  editButton: {
    fontSize: 16,
    fontWeight: '600'
  },
  content: {
    flex: 1,
    padding: 20
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 8,
    marginBottom: 20
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12
  },
  date: {
    fontSize: 12,
    marginBottom: 4
  },
  divider: {
    height: 1,
    marginVertical: 16
  },
  noteText: {
    fontSize: 16,
    lineHeight: 24
  }
});

export default NoteDetailScreen;
