import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { Radius, Spacing } from '@/constants/theme';
import { useDevCircle } from '@/context/DevCircleContext';

export interface AvatarSourceInfo {
  type: 'photos' | 'files' | 'camera' | 'preset' | 'url';
  fileName?: string;
  sourceLabel: string;
}

interface ChangeAvatarModalProps {
  visible: boolean;
  onClose: () => void;
  currentAvatar?: string;
  userName?: string;
  onAvatarSelected: (uri: string, info: AvatarSourceInfo) => void;
}

const PRESET_AVATARS = [
  {
    id: 'preset-1',
    label: 'Accra Mobile Dev',
    tag: 'Flutter / RN',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'preset-2',
    label: 'Senior Backend',
    tag: 'Go / Node.js',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'preset-3',
    label: 'Cloud Architect',
    tag: 'AWS / DevOps',
    url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'preset-4',
    label: 'AI & Data Eng',
    tag: 'Python / ML',
    url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'preset-5',
    label: 'Fintech Specialist',
    tag: 'Paystack / MoMo',
    url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'preset-6',
    label: 'UI/UX Designer',
    tag: 'Figma / Design',
    url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&auto=format&fit=crop&q=80',
  },
];

export const ChangeAvatarModal: React.FC<ChangeAvatarModalProps> = ({
  visible,
  onClose,
  currentAvatar,
  userName = 'Developer',
  onAvatarSelected,
}) => {
  const { colors } = useDevCircle();
  const [selectedUri, setSelectedUri] = useState<string | null>(null);
  const [selectedSource, setSelectedSource] = useState<AvatarSourceInfo | null>(null);
  const [customUrlInput, setCustomUrlInput] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [loading, setLoading] = useState(false);

  const previewUri = selectedUri !== null ? selectedUri : (currentAvatar || '');
  const activeSourceLabel = selectedSource ? selectedSource.sourceLabel : 'Current Photo';

  const handleClose = () => {
    setSelectedUri(null);
    setSelectedSource(null);
    setShowUrlInput(false);
    setCustomUrlInput('');
    onClose();
  };

  // 1. Upload from Photos (Image Library)
  const handlePickFromPhotos = async () => {
    try {
      setLoading(true);
      if (Platform.OS !== 'web') {
        const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!perm.granted) {
          Alert.alert(
            'Photos Permission Needed',
            'Please grant DevCircle access to your Photos library to upload a profile picture.'
          );
          setLoading(false);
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
        const newUri = asset.uri;
        const info: AvatarSourceInfo = {
          type: 'photos',
          fileName: asset.fileName || 'Photo from device library',
          sourceLabel: 'Uploaded from Photos',
        };
        setSelectedUri(newUri);
        setSelectedSource(info);
        onAvatarSelected(newUri, info);
        handleClose();
      }
    } catch (error) {
      console.warn('Error picking image from photos:', error);
      Alert.alert('Upload Error', 'Could not access device photos.');
    } finally {
      setLoading(false);
    }
  };

  // 2. Upload from Files (Device Documents / File Explorer / Downloads)
  const handlePickFromFiles = async () => {
    try {
      setLoading(true);
      const result = await DocumentPicker.getDocumentAsync({
        type: ['image/*'],
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        const newUri = asset.uri;
        const info: AvatarSourceInfo = {
          type: 'files',
          fileName: asset.name || 'File from device storage',
          sourceLabel: `Uploaded from Files (${asset.name || 'Image File'})`,
        };
        setSelectedUri(newUri);
        setSelectedSource(info);
        onAvatarSelected(newUri, info);
        handleClose();
      }
    } catch (error) {
      console.warn('Error picking document file:', error);
      Alert.alert('Upload Error', 'Could not open device file picker.');
    } finally {
      setLoading(false);
    }
  };

  // 3. Take Photo with Camera
  const handleTakePhoto = async () => {
    try {
      setLoading(true);
      if (Platform.OS !== 'web') {
        const perm = await ImagePicker.requestCameraPermissionsAsync();
        if (!perm.granted) {
          Alert.alert(
            'Camera Permission Needed',
            'Please grant DevCircle access to your camera to take a new profile picture.'
          );
          setLoading(false);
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
        const newUri = asset.uri;
        const info: AvatarSourceInfo = {
          type: 'camera',
          fileName: 'Camera Capture',
          sourceLabel: 'Captured from Camera',
        };
        setSelectedUri(newUri);
        setSelectedSource(info);
        onAvatarSelected(newUri, info);
        handleClose();
      }
    } catch (error) {
      console.warn('Error taking photo with camera:', error);
      Alert.alert('Camera Error', 'Could not open camera.');
    } finally {
      setLoading(false);
    }
  };

  // 4. Select Preset Avatar
  const handleSelectPreset = (url: string, label: string) => {
    const info: AvatarSourceInfo = {
      type: 'preset',
      fileName: label,
      sourceLabel: `Preset: ${label}`,
    };
    setSelectedUri(url);
    setSelectedSource(info);
    onAvatarSelected(url, info);
    handleClose();
  };

  // 5. Apply Custom URL
  const handleApplyCustomUrl = () => {
    if (!customUrlInput.trim()) {
      Alert.alert('URL Required', 'Please enter a valid image web URL.');
      return;
    }
    const info: AvatarSourceInfo = {
      type: 'url',
      fileName: 'Web Image URL',
      sourceLabel: 'Web URL Link',
    };
    setSelectedUri(customUrlInput.trim());
    setSelectedSource(info);
    onAvatarSelected(customUrlInput.trim(), info);
    setShowUrlInput(false);
    handleClose();
  };

  // 6. Reset / Remove Photo
  const handleRemovePhoto = () => {
    Alert.alert(
      'Remove Photo',
      'Do you want to reset your profile picture to the default initials avatar?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            const emptyUri = '';
            const info: AvatarSourceInfo = {
              type: 'preset',
              sourceLabel: 'Default Initials',
            };
            setSelectedUri(emptyUri);
            setSelectedSource(info);
            onAvatarSelected(emptyUri, info);
            handleClose();
          },
        },
      ]
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleClose}>
      <View style={styles.backdrop}>
        <TouchableOpacity
          style={styles.backdropDismiss}
          activeOpacity={1}
          onPress={handleClose}
        />

        <View
          style={[
            styles.sheetContainer,
            {
              backgroundColor: colors.card,
              borderColor: colors.cardBorder,
            },
          ]}>
          {/* Top handle bar */}
          <View style={styles.handleBar} />

          {/* Header */}
          <View style={styles.headerRow}>
            <View>
              <Text style={[styles.title, { color: colors.text }]}>Change Profile Picture</Text>
              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                Upload from photos, files, or capture with camera
              </Text>
            </View>
            <TouchableOpacity
              onPress={handleClose}
              style={[
                styles.closeButton,
                { backgroundColor: colors.inputBackground, borderColor: colors.cardBorder },
              ]}>
              <Ionicons name="close" size={18} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}>
            {/* Live Preview Plaque */}
            <View
              style={[
                styles.previewBox,
                {
                  backgroundColor: colors.inputBackground,
                  borderColor: colors.cardBorder,
                },
              ]}>
              <View style={styles.previewAvatarWrapper}>
                {previewUri ? (
                  <Image
                    source={{ uri: previewUri }}
                    style={styles.previewImage}
                    contentFit="cover"
                  />
                ) : (
                  <View
                    style={[
                      styles.previewFallback,
                      { backgroundColor: colors.background, borderColor: colors.primary },
                    ]}>
                    <Text style={[styles.fallbackInitials, { color: colors.primary }]}>
                      {userName.slice(0, 2).toUpperCase()}
                    </Text>
                  </View>
                )}
                <View style={[styles.activeStatusRing, { borderColor: colors.primary }]} />
              </View>

              <View style={styles.previewMeta}>
                <View style={styles.badgeRow}>
                  <View style={[styles.pillBadge, { backgroundColor: `${colors.primary}20` }]}>
                    <Ionicons name="checkmark-circle" size={12} color={colors.primary} />
                    <Text style={[styles.pillBadgeText, { color: colors.primary }]}>
                      {activeSourceLabel}
                    </Text>
                  </View>
                </View>
                <Text style={[styles.previewName, { color: colors.text }]}>{userName}</Text>
                <Text style={[styles.previewSubtext, { color: colors.textTertiary }]}>
                  Square 1:1 image format recommended
                </Text>
              </View>
            </View>

            {/* Main Action Cards: Photos vs Files */}
            <Text style={[styles.sectionHeading, { color: colors.textSecondary }]}>
              DEVICE UPLOAD OPTIONS
            </Text>

            <View style={styles.cardsGrid}>
              {/* Option 1: Upload from Photos */}
              <TouchableOpacity
                style={[
                  styles.uploadCard,
                  {
                    backgroundColor: colors.inputBackground,
                    borderColor: colors.primary,
                  },
                ]}
                activeOpacity={0.8}
                onPress={handlePickFromPhotos}
                disabled={loading}>
                <View style={[styles.cardIconBox, { backgroundColor: `${colors.primary}20` }]}>
                  <Ionicons name="images" size={24} color={colors.primary} />
                </View>
                <View style={styles.cardContent}>
                  <View style={styles.cardTitleRow}>
                    <Text style={[styles.cardTitle, { color: colors.text }]}>
                      Upload from Photos
                    </Text>
                    <View style={[styles.formatTag, { backgroundColor: `${colors.primary}15` }]}>
                      <Text style={[styles.formatTagText, { color: colors.primary }]}>GALLERY</Text>
                    </View>
                  </View>
                  <Text style={[styles.cardDesc, { color: colors.textSecondary }]}>
                    Select from device photo album with crop & square framing
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
              </TouchableOpacity>

              {/* Option 2: Upload from Files */}
              <TouchableOpacity
                style={[
                  styles.uploadCard,
                  {
                    backgroundColor: colors.inputBackground,
                    borderColor: '#38BDF8',
                  },
                ]}
                activeOpacity={0.8}
                onPress={handlePickFromFiles}
                disabled={loading}>
                <View style={[styles.cardIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                  <Ionicons name="folder-open" size={24} color="#38BDF8" />
                </View>
                <View style={styles.cardContent}>
                  <View style={styles.cardTitleRow}>
                    <Text style={[styles.cardTitle, { color: colors.text }]}>
                      Upload from Files
                    </Text>
                    <View style={[styles.formatTag, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                      <Text style={[styles.formatTagText, { color: '#38BDF8' }]}>DOCUMENTS</Text>
                    </View>
                  </View>
                  <Text style={[styles.cardDesc, { color: colors.textSecondary }]}>
                    Browse device storage, Downloads, iCloud Drive, or Files
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
              </TouchableOpacity>

              {/* Option 3: Take Photo with Camera */}
              <TouchableOpacity
                style={[
                  styles.uploadCard,
                  {
                    backgroundColor: colors.inputBackground,
                    borderColor: colors.cardBorder,
                  },
                ]}
                activeOpacity={0.8}
                onPress={handleTakePhoto}
                disabled={loading}>
                <View style={[styles.cardIconBox, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                  <Ionicons name="camera" size={24} color="#F59E0B" />
                </View>
                <View style={styles.cardContent}>
                  <Text style={[styles.cardTitle, { color: colors.text }]}>Take a Photo</Text>
                  <Text style={[styles.cardDesc, { color: colors.textSecondary }]}>
                    Use camera to capture a new developer headshot
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
              </TouchableOpacity>
            </View>

            {/* Presets Horizontal Carousel */}
            <View style={styles.presetsHeaderRow}>
              <Text style={[styles.sectionHeading, { color: colors.textSecondary }]}>
                CURATED DEVELOPER AVATARS
              </Text>
              <Text style={[styles.presetCountText, { color: colors.textTertiary }]}>
                {PRESET_AVATARS.length} styles
              </Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.presetsRow}>
              {PRESET_AVATARS.map((preset) => {
                const isSelected = previewUri === preset.url;
                return (
                  <TouchableOpacity
                    key={preset.id}
                    style={[
                      styles.presetCard,
                      {
                        backgroundColor: colors.inputBackground,
                        borderColor: isSelected ? colors.primary : colors.cardBorder,
                      },
                    ]}
                    activeOpacity={0.7}
                    onPress={() => handleSelectPreset(preset.url, preset.label)}>
                    <View style={styles.presetImageWrapper}>
                      <Image
                        source={{ uri: preset.url }}
                        style={styles.presetImage}
                        contentFit="cover"
                      />
                      {isSelected && (
                        <View style={[styles.selectedCheck, { backgroundColor: colors.primary }]}>
                          <Ionicons name="checkmark" size={12} color="#07111F" />
                        </View>
                      )}
                    </View>
                    <Text
                      numberOfLines={1}
                      style={[
                        styles.presetLabel,
                        { color: isSelected ? colors.primary : colors.text },
                      ]}>
                      {preset.label}
                    </Text>
                    <Text numberOfLines={1} style={[styles.presetTag, { color: colors.textTertiary }]}>
                      {preset.tag}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* More Options / URL toggle */}
            <View style={styles.bottomActions}>
              <TouchableOpacity
                style={[
                  styles.secondaryActionBtn,
                  { backgroundColor: colors.inputBackground, borderColor: colors.cardBorder },
                ]}
                activeOpacity={0.7}
                onPress={() => setShowUrlInput(!showUrlInput)}>
                <Ionicons name="link-outline" size={16} color={colors.primary} />
                <Text style={[styles.secondaryActionText, { color: colors.text }]}>
                  {showUrlInput ? 'Hide Web URL Input' : 'Paste Image Web URL'}
                </Text>
              </TouchableOpacity>

              {previewUri ? (
                <TouchableOpacity
                  style={[
                    styles.secondaryActionBtn,
                    { backgroundColor: 'rgba(239, 68, 68, 0.1)', borderColor: 'rgba(239, 68, 68, 0.3)' },
                  ]}
                  activeOpacity={0.7}
                  onPress={handleRemovePhoto}>
                  <Ionicons name="trash-outline" size={16} color="#EF4444" />
                  <Text style={[styles.secondaryActionText, { color: '#EF4444' }]}>
                    Reset to Default Initials
                  </Text>
                </TouchableOpacity>
              ) : null}
            </View>

            {/* Custom URL Expandable Input */}
            {showUrlInput && (
              <View
                style={[
                  styles.urlBox,
                  { backgroundColor: colors.inputBackground, borderColor: colors.cardBorder },
                ]}>
                <Text style={[styles.urlLabel, { color: colors.textSecondary }]}>
                  ENTER IMAGE URL
                </Text>
                <View style={styles.urlInputRow}>
                  <TextInput
                    style={[
                      styles.urlInput,
                      {
                        backgroundColor: colors.card,
                        borderColor: colors.cardBorder,
                        color: colors.text,
                      },
                    ]}
                    placeholder="https://example.com/avatar.jpg"
                    placeholderTextColor={colors.textTertiary}
                    value={customUrlInput}
                    onChangeText={setCustomUrlInput}
                    autoCapitalize="none"
                    keyboardType="url"
                  />
                  <TouchableOpacity
                    style={[styles.applyUrlBtn, { backgroundColor: colors.primary }]}
                    onPress={handleApplyCustomUrl}
                    activeOpacity={0.8}>
                    <Text style={styles.applyUrlBtnText}>Apply</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(7, 17, 31, 0.75)',
    justifyContent: 'flex-end',
  },
  backdropDismiss: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  sheetContainer: {
    maxHeight: '90%',
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    borderTopWidth: 1,
    paddingTop: Spacing.sm,
    paddingBottom: Platform.OS === 'ios' ? Spacing.xxl : Spacing.xl,
  },
  handleBar: {
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#334155',
    alignSelf: 'center',
    marginBottom: Spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  previewBox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: 1,
    marginBottom: Spacing.lg,
    gap: Spacing.md,
  },
  previewAvatarWrapper: {
    position: 'relative',
    width: 72,
    height: 72,
  },
  previewImage: {
    width: 72,
    height: 72,
    borderRadius: 36,
  },
  previewFallback: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackInitials: {
    fontSize: 24,
    fontWeight: '800',
  },
  activeStatusRing: {
    position: 'absolute',
    top: -2,
    left: -2,
    right: -2,
    bottom: -2,
    borderRadius: 38,
    borderWidth: 2,
  },
  previewMeta: {
    flex: 1,
  },
  badgeRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  pillBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  pillBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  previewName: {
    fontSize: 15,
    fontWeight: '700',
  },
  previewSubtext: {
    fontSize: 11,
    marginTop: 2,
  },
  sectionHeading: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: Spacing.sm,
  },
  cardsGrid: {
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  uploadCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: 1.5,
    gap: Spacing.md,
  },
  cardIconBox: {
    width: 46,
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContent: {
    flex: 1,
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  formatTag: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 4,
  },
  formatTagText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  cardDesc: {
    fontSize: 12,
    lineHeight: 16,
  },
  presetsHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  presetCountText: {
    fontSize: 11,
    fontWeight: '500',
  },
  presetsRow: {
    gap: Spacing.sm,
    paddingBottom: Spacing.sm,
    marginBottom: Spacing.md,
  },
  presetCard: {
    width: 104,
    padding: Spacing.sm,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  presetImageWrapper: {
    position: 'relative',
    marginBottom: 6,
  },
  presetImage: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  selectedCheck: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  presetLabel: {
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
  },
  presetTag: {
    fontSize: 9,
    marginTop: 1,
    textAlign: 'center',
  },
  bottomActions: {
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  secondaryActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  secondaryActionText: {
    fontSize: 13,
    fontWeight: '600',
  },
  urlBox: {
    marginTop: Spacing.sm,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  urlLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
    marginBottom: Spacing.xs,
  },
  urlInputRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  urlInput: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.sm,
    fontSize: 13,
  },
  applyUrlBtn: {
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyUrlBtnText: {
    color: '#07111F',
    fontWeight: '700',
    fontSize: 13,
  },
});
