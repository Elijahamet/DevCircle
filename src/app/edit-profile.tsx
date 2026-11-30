import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { Radius, Spacing } from '@/constants/theme';
import { Avatar } from '@/components/Avatar';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import { ChangeAvatarModal, AvatarSourceInfo } from '@/components/ChangeAvatarModal';
import { useDevCircle } from '@/context/DevCircleContext';

export default function EditProfileScreen() {
  const router = useRouter();
  const { currentUser, updateCurrentUser, colors } = useDevCircle();

  const [avatar, setAvatar] = useState(currentUser.avatar);
  const [avatarSourceLabel, setAvatarSourceLabel] = useState<string>('');
  const [avatarModalVisible, setAvatarModalVisible] = useState(false);
  const [avatarUploading, setAvatarUploading] = useState(false);

  const [name, setName] = useState(currentUser.name);
  const [username, setUsername] = useState(currentUser.username);
  const [role, setRole] = useState(currentUser.role);
  const [bio, setBio] = useState(currentUser.bio);
  const [location, setLocation] = useState(currentUser.location);
  const [skills, setSkills] = useState(currentUser.skills.join(', '));
  const [githubUrl, setGithubUrl] = useState(currentUser.githubUrl || '');
  const [portfolioUrl, setPortfolioUrl] = useState(currentUser.portfolioUrl || '');
  const [websiteUrl, setWebsiteUrl] = useState(currentUser.websiteUrl || '');
  const [education, setEducation] = useState(currentUser.education || '');
  const [experience, setExperience] = useState(currentUser.experience || '');
  const [saving, setSaving] = useState(false);

  // 1. Direct Upload from Photos
  const handlePickFromPhotos = async () => {
    try {
      setAvatarUploading(true);
      if (Platform.OS !== 'web') {
        const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!perm.granted) {
          Alert.alert(
            'Photos Permission Needed',
            'Please grant DevCircle access to your Photos library to upload a profile picture.'
          );
          setAvatarUploading(false);
          return;
        }
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.9,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        setAvatar(asset.uri);
        setAvatarSourceLabel('Uploaded from Photos');
      }
    } catch (error) {
      console.warn('Error picking image from photos:', error);
      Alert.alert('Upload Error', 'Could not access device photos.');
    } finally {
      setAvatarUploading(false);
    }
  };

  // 2. Direct Upload from Files
  const handlePickFromFiles = async () => {
    try {
      setAvatarUploading(true);
      const result = await DocumentPicker.getDocumentAsync({
        type: ['image/*'],
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        setAvatar(asset.uri);
        setAvatarSourceLabel(`Uploaded from Files: ${asset.name || 'image'}`);
      }
    } catch (error) {
      console.warn('Error picking document file:', error);
      Alert.alert('Upload Error', 'Could not open device file picker.');
    } finally {
      setAvatarUploading(false);
    }
  };

  // 3. Take Photo with Camera
  const handleTakePhoto = async () => {
    try {
      setAvatarUploading(true);
      if (Platform.OS !== 'web') {
        const perm = await ImagePicker.requestCameraPermissionsAsync();
        if (!perm.granted) {
          Alert.alert(
            'Camera Permission Needed',
            'Please grant DevCircle access to your camera to take a profile picture.'
          );
          setAvatarUploading(false);
          return;
        }
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.9,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        setAvatar(asset.uri);
        setAvatarSourceLabel('Captured from Camera');
      }
    } catch (error) {
      console.warn('Error taking photo with camera:', error);
      Alert.alert('Camera Error', 'Could not open camera.');
    } finally {
      setAvatarUploading(false);
    }
  };

  const handleAvatarSelected = (newUri: string, info: AvatarSourceInfo) => {
    setAvatar(newUri);
    setAvatarSourceLabel(info.sourceLabel);
  };

  const handleResetAvatar = () => {
    setAvatar(currentUser.avatar);
    setAvatarSourceLabel('');
  };

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Validation Error', 'Full name cannot be empty');
      return;
    }
    if (!username.trim()) {
      Alert.alert('Validation Error', 'Username cannot be empty');
      return;
    }

    setSaving(true);
    const parsedSkills = skills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    setTimeout(() => {
      updateCurrentUser({
        avatar: avatar.trim(),
        name: name.trim(),
        username: username.trim().toLowerCase(),
        role: role.trim(),
        bio: bio.trim(),
        location: location.trim(),
        skills: parsedSkills.length > 0 ? parsedSkills : currentUser.skills,
        githubUrl: githubUrl.trim(),
        portfolioUrl: portfolioUrl.trim(),
        websiteUrl: websiteUrl.trim(),
        education: education.trim(),
        experience: experience.trim(),
      });

      setSaving(false);
      Alert.alert('Profile Saved', 'Your developer profile has been updated.', [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]);
    }, 500);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}>
        {/* Header */}
        <View
          style={[
            styles.header,
            {
              backgroundColor: colors.headerBg,
              borderBottomColor: colors.headerBorder,
            },
          ]}>
          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={() => router.back()}
            activeOpacity={0.7}>
            <Text style={[styles.cancelText, { color: colors.textSecondary }]}>Cancel</Text>
          </TouchableOpacity>

          <Text style={[styles.headerTitle, { color: colors.text }]}>Edit Profile</Text>

          <Button
            title="Save"
            onPress={handleSave}
            variant="primary"
            size="sm"
            loading={saving}
          />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled">
          {/* Avatar edit section */}
          <View style={styles.avatarSection}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setAvatarModalVisible(true)}
              style={styles.avatarTouchWrapper}>
              <Avatar url={avatar} name={name} size={92} showBorder={true} />
              <View style={[styles.avatarCameraBadge, { backgroundColor: colors.primary }]}>
                <Ionicons name="camera" size={16} color="#07111F" />
              </View>
            </TouchableOpacity>

            {avatarSourceLabel ? (
              <View style={[styles.sourceBadge, { backgroundColor: `${colors.primary}20` }]}>
                <Ionicons name="checkmark-circle" size={13} color={colors.primary} />
                <Text style={[styles.sourceBadgeText, { color: colors.primary }]}>
                  {avatarSourceLabel}
                </Text>
                <TouchableOpacity onPress={handleResetAvatar} hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}>
                  <Text style={[styles.resetText, { color: colors.textTertiary }]}>Reset</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <Text style={[styles.avatarHint, { color: colors.textSecondary }]}>
                Tap avatar or choose upload method below
              </Text>
            )}

            {/* Quick Upload Buttons: Photos vs Files */}
            <View style={styles.quickUploadRow}>
              <TouchableOpacity
                style={[
                  styles.quickUploadBtn,
                  { backgroundColor: colors.inputBackground, borderColor: colors.primary },
                ]}
                activeOpacity={0.8}
                onPress={handlePickFromPhotos}
                disabled={avatarUploading}>
                <Ionicons name="images" size={17} color={colors.primary} />
                <Text style={[styles.quickUploadText, { color: colors.text }]}>Photos</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.quickUploadBtn,
                  { backgroundColor: colors.inputBackground, borderColor: '#38BDF8' },
                ]}
                activeOpacity={0.8}
                onPress={handlePickFromFiles}
                disabled={avatarUploading}>
                <Ionicons name="folder-open" size={17} color="#38BDF8" />
                <Text style={[styles.quickUploadText, { color: colors.text }]}>Files</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.quickUploadBtn,
                  { backgroundColor: colors.inputBackground, borderColor: colors.cardBorder },
                ]}
                activeOpacity={0.8}
                onPress={handleTakePhoto}
                disabled={avatarUploading}>
                <Ionicons name="camera" size={17} color="#F59E0B" />
                <Text style={[styles.quickUploadText, { color: colors.text }]}>Camera</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.quickUploadBtn,
                  { backgroundColor: colors.inputBackground, borderColor: colors.cardBorder },
                ]}
                activeOpacity={0.8}
                onPress={() => setAvatarModalVisible(true)}>
                <Ionicons name="ellipsis-horizontal" size={17} color={colors.textSecondary} />
                <Text style={[styles.quickUploadText, { color: colors.textSecondary }]}>More</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Input
            label="Avatar Image URL"
            value={avatar}
            onChangeText={setAvatar}
            placeholder="https://..."
            autoCapitalize="none"
            leftIcon={<Ionicons name="image-outline" size={18} color={colors.textTertiary} />}
          />

          <Input
            label="Full Name"
            value={name}
            onChangeText={setName}
            placeholder="e.g. Kofi Mensah"
            leftIcon={<Ionicons name="person-outline" size={18} color={colors.textTertiary} />}
          />

          <Input
            label="Username"
            value={username}
            onChangeText={(t) => setUsername(t.replace(/\s+/g, '').toLowerCase())}
            placeholder="e.g. koficodes"
            autoCapitalize="none"
            leftIcon={<Ionicons name="at-outline" size={18} color={colors.textTertiary} />}
          />

          <Input
            label="Headline / Professional Role"
            value={role}
            onChangeText={setRole}
            placeholder="e.g. Senior Full-Stack Engineer"
            leftIcon={<Ionicons name="briefcase-outline" size={18} color={colors.textTertiary} />}
          />

          <Input
            label="Location"
            value={location}
            onChangeText={setLocation}
            placeholder="e.g. Accra, Ghana 🇬🇭"
            leftIcon={<Ionicons name="location-outline" size={18} color={colors.textTertiary} />}
          />

          <Input
            label="Biography"
            value={bio}
            onChangeText={setBio}
            placeholder="Share what you build and tech stacks you love..."
            multiline={true}
            numberOfLines={4}
            style={{ minHeight: 80 }}
          />

          <Input
            label="Technical Skills (comma separated)"
            value={skills}
            onChangeText={setSkills}
            placeholder="TypeScript, React Native, Node.js, Go"
            leftIcon={<Ionicons name="code-slash-outline" size={18} color={colors.textTertiary} />}
          />

          <Input
            label="Experience Level"
            value={experience}
            onChangeText={setExperience}
            placeholder="e.g. 5+ years in Web & Mobile Engineering"
            leftIcon={<Ionicons name="ribbon-outline" size={18} color={colors.textTertiary} />}
          />

          <Input
            label="Education"
            value={education}
            onChangeText={setEducation}
            placeholder="e.g. BSc Computer Science, KNUST"
            leftIcon={<Ionicons name="school-outline" size={18} color={colors.textTertiary} />}
          />

          <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>DEVELOPER LINKS</Text>

          <Input
            label="GitHub Profile URL"
            value={githubUrl}
            onChangeText={setGithubUrl}
            placeholder="https://github.com/..."
            autoCapitalize="none"
            leftIcon={<Ionicons name="logo-github" size={18} color={colors.textTertiary} />}
          />

          <Input
            label="Portfolio URL"
            value={portfolioUrl}
            onChangeText={setPortfolioUrl}
            placeholder="https://yourportfolio.dev"
            autoCapitalize="none"
            leftIcon={<Ionicons name="globe-outline" size={18} color={colors.textTertiary} />}
          />

          <Input
            label="Website or Blog URL"
            value={websiteUrl}
            onChangeText={setWebsiteUrl}
            placeholder="https://..."
            autoCapitalize="none"
            leftIcon={<Ionicons name="link-outline" size={18} color={colors.textTertiary} />}
          />
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Change Avatar Sheet Modal */}
      <ChangeAvatarModal
        visible={avatarModalVisible}
        onClose={() => setAvatarModalVisible(false)}
        currentAvatar={avatar}
        userName={name}
        onAvatarSelected={handleAvatarSelected}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07111F',
  },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: '#121F30',
  },
  cancelBtn: {
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  cancelText: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '500',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  scrollContent: {
    padding: Spacing.lg,
    paddingBottom: 40,
  },
  avatarSection: {
    alignItems: 'center',
    marginVertical: Spacing.md,
    gap: 10,
  },
  avatarTouchWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarCameraBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#07111F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarHint: {
    fontSize: 12,
  },
  sourceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  sourceBadgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  resetText: {
    fontSize: 11,
    textDecorationLine: 'underline',
    marginLeft: 4,
  },
  quickUploadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  quickUploadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radius.md,
    borderWidth: 1.5,
  },
  quickUploadText: {
    fontSize: 12,
    fontWeight: '700',
  },
  sectionHeader: {
    fontSize: 11,
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 0.8,
    marginTop: 16,
    marginBottom: 12,
  },
});
