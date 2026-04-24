import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import moment from 'moment';

const NoteCard = ({
  title,
  content,
  imageUrl,
  createdAt,
  updatedAt,
  onPress,
  onEdit,
  onDelete
}) => {
  const { theme } = useTheme();

  const formatDate = (date) => {
    if (!date) return '';
    if (date.toDate) {
      return moment(date.toDate()).format('MMM DD, YYYY');
    }
    return moment(date).format('MMM DD, YYYY');
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.card,
        { backgroundColor: theme.colors.surface }
      ]}
    >
      {imageUrl && (
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
        />
      )}
      <View style={styles.content}>
        <Text
          style={[styles.title, { color: theme.colors.text }]}
          numberOfLines={2}
        >
          {title || 'Untitled'}
        </Text>
        <Text
          style={[styles.preview, { color: theme.colors.textSecondary }]}
          numberOfLines={2}
        >
          {content}
        </Text>
        <Text style={[styles.date, { color: theme.colors.textSecondary }]}>
          {formatDate(updatedAt || createdAt)}
        </Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={onEdit}>
          <Text style={[styles.actionButton, { color: theme.colors.primary }]}>
            ✎
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onDelete}>
          <Text style={[styles.actionButton, { color: theme.colors.error }]}>
            ✕
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    padding: 12,
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'center'
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 6,
    marginRight: 12
  },
  content: {
    flex: 1
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4
  },
  preview: {
    fontSize: 13,
    marginBottom: 6
  },
  date: {
    fontSize: 12
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginLeft: 8
  },
  actionButton: {
    fontSize: 18,
    fontWeight: 'bold'
  }
});

export default NoteCard;
