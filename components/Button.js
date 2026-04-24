import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const Button = ({
  onPress,
  title,
  isLoading = false,
  disabled = false,
  variant = 'primary',
  style
}) => {
  const { theme } = useTheme();

  const buttonColor = variant === 'primary' ? theme.colors.primary : theme.colors.secondary;
  const backgroundColor = disabled ? theme.colors.border : buttonColor;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || isLoading}
      style={[
        styles.button,
        { backgroundColor },
        style
      ]}
    >
      {isLoading ? (
        <ActivityIndicator color={theme.colors.background} size="small" />
      ) : (
        <Text style={[styles.buttonText, { color: theme.colors.background }]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600'
  }
});

export default Button;
