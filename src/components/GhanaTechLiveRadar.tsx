import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Radius, Spacing } from '@/constants/theme';
import { useDevCircle } from '@/context/DevCircleContext';
import { isSupabaseConfigured } from '@/lib/supabase';

const LIVE_UPDATES = [
  { id: '1', city: 'Accra', text: '@koficodes solved Paystack MoMo webhook idempotency in Go', tag: 'ACCRA' },
  { id: '2', city: 'Kumasi', text: '@ama_dev published React Native offline sync architecture', tag: 'KUMASI' },
  { id: '3', city: 'Takoradi', text: '5 new remote TypeScript roles added in Job Board', tag: 'TAKORADI' },
  { id: '4', city: 'Campus', text: 'KNUST Tech Chapter announced Hackathon 2026', tag: 'KNUST' },
  { id: '5', city: 'Accra', text: 'Accra DevFest 2026 CFP speaker submissions open', tag: 'DEVCON' },
];

export const GhanaTechLiveRadar: React.FC = () => {
  const { colors } = useDevCircle();
  const isNative = Platform.OS !== 'web';

  const [tickerIndex, setTickerIndex] = useState(0);
  const [pulseAnim] = useState(() => new Animated.Value(1));
  const [waveAnim] = useState(() => new Animated.Value(1));
  const [waveOpacity] = useState(() => new Animated.Value(0.6));
  const [activeCity, setActiveCity] = useState<'All' | 'Accra' | 'Kumasi' | 'Takoradi'>('All');
  const [isLive] = useState(true);

  const supabaseReady = isSupabaseConfigured();

  // Radar Pulse animation
  useEffect(() => {
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.25,
          duration: 900,
          useNativeDriver: isNative,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: isNative,
        }),
      ])
    );

    const waveLoop = Animated.loop(
      Animated.parallel([
        Animated.timing(waveAnim, {
          toValue: 2.2,
          duration: 1600,
          useNativeDriver: isNative,
        }),
        Animated.sequence([
          Animated.timing(waveOpacity, {
            toValue: 0.8,
            duration: 300,
            useNativeDriver: isNative,
          }),
          Animated.timing(waveOpacity, {
            toValue: 0,
            duration: 1300,
            useNativeDriver: isNative,
          }),
        ]),
      ])
    );

    pulseLoop.start();
    waveLoop.start();

    // Rotate ticker every 4 seconds
    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % LIVE_UPDATES.length);
    }, 4000);

    return () => {
      pulseLoop.stop();
      waveLoop.stop();
      clearInterval(interval);
    };
  }, [pulseAnim, waveAnim, waveOpacity, isNative]);

  const activeItem = LIVE_UPDATES[tickerIndex];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.card,
          borderColor: colors.cardBorder,
        },
      ]}>
      {/* Top Header Row with Radar Pulse & Supabase Status */}
      <View style={styles.topRow}>
        <View style={styles.radarStatusWrap}>
          {/* Animated concentric radar wave */}
          <View style={styles.radarDotWrapper}>
            <Animated.View
              pointerEvents="none"
              style={[
                styles.radarWave,
                {
                  borderColor: colors.primary,
                  opacity: waveOpacity,
                  transform: [{ scale: waveAnim }],
                },
              ]}
            />
            <Animated.View
              style={[
                styles.radarDot,
                {
                  backgroundColor: colors.primary,
                  transform: [{ scale: pulseAnim }],
                },
              ]}
            />
          </View>

          <Text style={[styles.radarStatusText, { color: colors.text }]}>
            GHANA TECH RADAR
          </Text>

          <View style={[styles.livePill, { backgroundColor: `${colors.primary}20` }]}>
            <Text style={[styles.livePillText, { color: colors.primary }]}>
              {isLive ? 'LIVE' : 'OFFLINE'}
            </Text>
          </View>
        </View>

        {/* Supabase Status Pill */}
        <View
          style={[
            styles.supabaseBadge,
            {
              backgroundColor: supabaseReady ? 'rgba(56, 189, 248, 0.15)' : 'rgba(25, 230, 140, 0.12)',
              borderColor: supabaseReady ? '#38BDF8' : colors.primary,
            },
          ]}>
          <Ionicons
            name={supabaseReady ? 'cloud-done-outline' : 'flash-outline'}
            size={11}
            color={supabaseReady ? '#38BDF8' : colors.primary}
          />
          <Text
            style={[
              styles.supabaseBadgeText,
              { color: supabaseReady ? '#38BDF8' : colors.primary },
            ]}>
            {supabaseReady ? 'SUPABASE CLOUD' : 'REAL-TIME LOCAL'}
          </Text>
        </View>
      </View>

      {/* City Hub Metrics Ticker Row */}
      <View style={styles.cityHubsRow}>
        <TouchableOpacity
          style={[
            styles.cityPill,
            {
              backgroundColor: activeCity === 'All' ? colors.primary : colors.inputBackground,
              borderColor: activeCity === 'All' ? colors.primary : colors.cardBorder,
            },
          ]}
          onPress={() => setActiveCity('All')}
          activeOpacity={0.7}>
          <Text
            style={[
              styles.cityPillText,
              { color: activeCity === 'All' ? '#07111F' : colors.text },
            ]}>
            🇬🇭 All Hubs (284)
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.cityPill,
            {
              backgroundColor: activeCity === 'Accra' ? colors.primary : colors.inputBackground,
              borderColor: activeCity === 'Accra' ? colors.primary : colors.cardBorder,
            },
          ]}
          onPress={() => setActiveCity('Accra')}
          activeOpacity={0.7}>
          <Text
            style={[
              styles.cityPillText,
              { color: activeCity === 'Accra' ? '#07111F' : colors.text },
            ]}>
            Accra (164)
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.cityPill,
            {
              backgroundColor: activeCity === 'Kumasi' ? colors.primary : colors.inputBackground,
              borderColor: activeCity === 'Kumasi' ? colors.primary : colors.cardBorder,
            },
          ]}
          onPress={() => setActiveCity('Kumasi')}
          activeOpacity={0.7}>
          <Text
            style={[
              styles.cityPillText,
              { color: activeCity === 'Kumasi' ? '#07111F' : colors.text },
            ]}>
            Kumasi (72)
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.cityPill,
            {
              backgroundColor: activeCity === 'Takoradi' ? colors.primary : colors.inputBackground,
              borderColor: activeCity === 'Takoradi' ? colors.primary : colors.cardBorder,
            },
          ]}
          onPress={() => setActiveCity('Takoradi')}
          activeOpacity={0.7}>
          <Text
            style={[
              styles.cityPillText,
              { color: activeCity === 'Takoradi' ? '#07111F' : colors.text },
            ]}>
            Takoradi (34)
          </Text>
        </TouchableOpacity>
      </View>

      {/* Rotating Developer Activity Ticker */}
      <View
        style={[
          styles.tickerContainer,
          {
            backgroundColor: colors.inputBackground,
            borderColor: colors.cardBorder,
          },
        ]}>
        <View style={[styles.tickerTag, { backgroundColor: `${colors.primary}20` }]}>
          <Text style={[styles.tickerTagText, { color: colors.primary }]}>
            {activeItem.tag}
          </Text>
        </View>

        <Text
          numberOfLines={1}
          style={[styles.tickerMessage, { color: colors.text }]}>
          {activeItem.text}
        </Text>

        <Ionicons name="trending-up" size={13} color={colors.primary} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: Spacing.md,
    marginTop: Spacing.sm,
    marginBottom: Spacing.sm,
    padding: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: 1.5,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  radarStatusWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  radarDotWrapper: {
    width: 14,
    height: 14,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  radarWave: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1.5,
  },
  radarDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  radarStatusText: {
    fontSize: 11.5,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  livePill: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 4,
  },
  livePillText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  supabaseBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Radius.full,
    borderWidth: 1,
  },
  supabaseBadgeText: {
    fontSize: 9.5,
    fontWeight: '700',
  },
  cityHubsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: Spacing.sm,
  },
  cityPill: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: Radius.sm,
    borderWidth: 1,
  },
  cityPillText: {
    fontSize: 11,
    fontWeight: '600',
  },
  tickerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 7,
    borderRadius: Radius.sm,
    borderWidth: 1,
  },
  tickerTag: {
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: 4,
  },
  tickerTagText: {
    fontSize: 9,
    fontWeight: '800',
  },
  tickerMessage: {
    flex: 1,
    fontSize: 12,
    fontWeight: '500',
  },
});
