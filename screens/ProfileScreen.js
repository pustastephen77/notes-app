import React, { useState, useEffect } from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  Alert
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useAuthContext } from '../context/AuthContext';
import { useUserProfile } from '../services/userProfileHooks';
import { useImageUpload } from '../services/imageUploadHooks';
import Button from '../components/Button';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const ProfileScreen = ({ navigation }) => {
  const { theme, isDarkMode, toggleTheme } = useTheme();
  const { user, logout } = useAuthContext();
  const { getUserProfile, uploadProfileImage, isLoading, error } = useUserProfile();
  const { pickImage } = useImageUpload();

  const [profile, setProfile] = useState(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState(false);
  const [profileError, setProfileError] = useState('');

  useEffect(() => {
    loadProfile();
  }, [user]);

  const loadProfile = async () => {
    if (!user?.uid) return;

    setIsLoadingProfile(true);
    try {
      const userProfile = await getUserProfile(user.uid);
      setProfile(userProfile);
    } catch (err) {
      setProfileError('Failed to load profile');
    } finally {
      setIsLoadingProfile(false);
    }
  };

  const handleChangeProfileImage = async () => {
    try {
      const uri = await pickImage();
      if (uri) {
        setIsLoadingProfile(true);
        await uploadProfileImage(user.uid, uri);
        await loadProfile();
      }
    } catch (err) {
      setProfileError('Failed to upload image');
    } finally {
      setIsLoadingProfile(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Sign Out',
          onPress: () => logout(),
          style: 'destructive'
        }
      ]
    );
  };

  if (isLoadingProfile && !profile) {
    return <LoadingSpinner />;
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            Profile
          </Text>
        </View>

        {(profileError || error) && (
          <ErrorMessage
            message={profileError || error}
            onDismiss={() => setProfileError('')}
            style={styles.errorMessage}
          />
        )}

        <View style={styles.profileSection}>
          <TouchableOpacity onPress={handleChangeProfileImage} disabled={isLoading}>
            {profile?.photoURL ? (
              <Image
                source={{ uri: profile.photoURL }}
                style={styles.profileImage}
              />
            ) : (
              <View
                style={[
                  styles.profileImage,
                  { backgroundColor: theme.colors.surface }
                ]}
              >
                <Text style={[styles.initial, { color: theme.colors.primary }]}>
                  {profile?.displayName?.charAt(0)?.toUpperCase() || 'U'}
                </Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity onPress={handleChangeProfileImage} disabled={isLoading}>
            <Text style={[styles.changePhotoButton, { color: theme.colors.primary }]}>
              {isLoading ? 'Uploading...' : 'Change Photo'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoSection}>
          <View style={styles.infoRow}>
            <Text style={[styles.label, { color: theme.colors.textSecondary }]}>
              Name
            </Text>
            <Text style={[styles.value, { color: theme.colors.text }]}>
              {profile?.displayName || 'Not set'}
            </Text>
          </View>

          <View style={[styles.infoDivider, { backgroundColor: theme.colors.border }]} />

          <View style={styles.infoRow}>
            <Text style={[styles.label, { color: theme.colors.textSecondary }]}>
              Email
            </Text>
            <Text style={[styles.value, { color: theme.colors.text }]}>
              {profile?.email || user?.email}
            </Text>
          </View>
        </View>

        <View style={styles.settingsSection}>
          <View style={styles.settingRow}>
            <Text style={[styles.settingLabel, { color: theme.colors.text }]}>
              Dark Mode
            </Text>
            <TouchableOpacity
              onPress={toggleTheme}
              style={[
                styles.toggle,
                {
                  backgroundColor: isDarkMode
                    ? theme.colors.primary
                    : theme.colors.surface,
                  borderColor: theme.colors.border
                }
              ]}
            >
              <View
                style={[
                  styles.toggleThumb,
                  {
                    transform: [{ translateX: isDarkMode ? 20 : 0 }],
                    backgroundColor: theme.colors.background
                  }
                ]}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.actionsSection}>
          <Button
            title="Sign Out"
            onPress={handleLogout}
            variant="secondary"
            style={styles.logoutButton}
          />
        </View>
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
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold'
  },
  errorMessage: {
    marginHorizontal: 20,
    marginTop: 12
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 24
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12
  },
  initial: {
    fontSize: 48,
    fontWeight: 'bold'
  },
  changePhotoButton: {
    fontSize: 14,
    fontWeight: '600'
  },
  infoSection: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    marginVertical: 8
  },
  infoRow: {
    paddingVertical: 12
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4
  },
  value: {
    fontSize: 16,
    fontWeight: '500'
  },
  infoDivider: {
    height: 1,
    marginVertical: 8
  },
  settingsSection: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    marginVertical: 8
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500'
  },
  toggle: {
    width: 50,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    justifyContent: 'center',
    paddingHorizontal: 2
  },
  toggleThumb: {
    width: 24,
    height: 24,
    borderRadius: 12
  },
  actionsSection: {
    paddingHorizontal: 20,
    paddingVertical: 24
  },
  logoutButton: {
    marginBottom: 20
  }
});

export default ProfileScreen;
