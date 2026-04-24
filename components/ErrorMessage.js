import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const ErrorMessage = ({ message, onDismiss, style }) => {
  const { theme } = useTheme();

  if (!message) return null;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.error },
        style
      ]}
    >
      <Text style={[styles.text, { color: 'white' }]}>
        {message}
      </Text>
      {onDismiss && (
        <TouchableOpacity onPress={onDismiss}>
          <Text style={styles.closeButton}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginVertical: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  text: {
    fontSize: 14,
    fontWeight: '500',
    flex: 1
  },
  closeButton: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginLeft: 8
  }
});

export default ErrorMessage;
