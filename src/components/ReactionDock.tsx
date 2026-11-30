import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Platform,
} from 'react-native';
import { Radius, Spacing } from '@/constants/theme';
import { useDevCircle } from '@/context/DevCircleContext';

export type ReactionEmoji = '❤️' | '🔥' | '🚀' | '💡' | '👏';

interface ReactionOption {
  emoji: ReactionEmoji;
  label: string;
}

const REACTIONS: ReactionOption[] = [
  { emoji: '❤️', label: 'Love' },
  { emoji: '🔥', label: 'Fire' },
  { emoji: '🚀', label: 'Ship It' },
  { emoji: '💡', label: 'Insight' },
  { emoji: '👏', label: 'Clap' },
];

interface ReactionDockProps {
  visible: boolean;
  onSelectReaction: (emoji: ReactionEmoji) => void;
  onClose: () => void;
  currentReaction?: ReactionEmoji;
}

export const ReactionDock: React.FC<ReactionDockProps> = ({
  visible,
  onSelectReaction,
  onClose,
  currentReaction,
}) => {
  const { colors } = useDevCircle();
  const isNative = Platform.OS !== 'web';

  const [scaleAnims] = useState(() =>
    REACTIONS.map(() => new Animated.Value(1))
  );

  if (!visible) return null;

  const handleSelect = (emoji: ReactionEmoji, index: number) => {
    Animated.sequence([
      Animated.timing(scaleAnims[index], {
        toValue: 1.45,
        duration: 90,
        useNativeDriver: isNative,
      }),
      Animated.spring(scaleAnims[index], {
        toValue: 1,
        friction: 3,
        tension: 80,
        useNativeDriver: isNative,
      }),
    ]).start(() => {
      onSelectReaction(emoji);
      onClose();
    });
  };

  return (
    <View style={styles.overlay}>
      <TouchableOpacity
        style={styles.backdropDismiss}
        activeOpacity={1}
        onPress={onClose}
      />
      <View
        style={[
          styles.dockContainer,
          {
            backgroundColor: colors.card,
            borderColor: colors.cardBorder,
          },
        ]}>
        {REACTIONS.map((item, index) => {
          const isSelected = currentReaction === item.emoji;
          return (
            <TouchableOpacity
              key={item.emoji}
              activeOpacity={0.7}
              onPress={() => handleSelect(item.emoji, index)}
              style={[
                styles.emojiBtn,
                isSelected && {
                  backgroundColor: `${colors.primary}20`,
                  borderRadius: Radius.full,
                },
              ]}>
              <Animated.Text
                style={[
                  styles.emojiText,
                  { transform: [{ scale: scaleAnims[index] }] },
                ]}>
                {item.emoji}
              </Animated.Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    bottom: 40,
    left: Spacing.md,
    zIndex: 999,
  },
  backdropDismiss: {
    position: 'absolute',
    top: -500,
    left: -500,
    right: -500,
    bottom: -500,
  },
  dockContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    shadowColor: '#19E68C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
    gap: 4,
  },
  emojiBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  emojiText: {
    fontSize: 22,
  },
});
