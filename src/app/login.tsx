import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Radius, Spacing } from '@/constants/theme';
import { DevCircleLogo } from '@/components/DevCircleLogo';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import { useDevCircle } from '@/context/DevCircleContext';

export default function LoginScreen() {
  const router = useRouter();
  const { login, colors, themeMode, toggleTheme } = useDevCircle();

  const [email, setEmail] = useState('kofi@devcircle.gh');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignIn = () => {
    setError('');
    if (!email.trim()) {
      setError('Please enter your email or username');
      return;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      login(email.trim(), password);
      router.replace('/(tabs)');
    }, 600);
  };

  const handleDemoSignIn = () => {
    setEmail('kofi@devcircle.gh');
    setPassword('password123');
    login('kofi@devcircle.gh');
    router.replace('/(tabs)');
  };

  const handleSocialSignIn = (provider: 'GitHub' | 'Google') => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      login(`${provider.toLowerCase()}@devcircle.gh`);
      router.replace('/(tabs)');
    }, 600);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}>
        {/* Top Navigation Bar */}
        <View style={[styles.topBar, { borderBottomColor: colors.border }]}>
          <TouchableOpacity
            style={[styles.backBtn, { backgroundColor: colors.inputBackground, borderColor: colors.cardBorder }]}
            onPress={() => router.back()}
            activeOpacity={0.7}>
            <Ionicons name="arrow-back" size={20} color={colors.text} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={toggleTheme}
            activeOpacity={0.7}
            style={[
              styles.themeToggleBtn,
              { backgroundColor: colors.inputBackground, borderColor: colors.cardBorder },
            ]}>
            <Ionicons
              name={themeMode === 'dark' ? 'sunny-outline' : 'moon-outline'}
              size={18}
              color={themeMode === 'dark' ? '#F59E0B' : colors.text}
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          {/* Header & Logo */}
          <View style={styles.header}>
            <DevCircleLogo size="lg" showText={false} />

            <View style={[styles.ghanaBadge, { backgroundColor: `${colors.primary}15`, borderColor: `${colors.primary}35` }]}>
              <Text style={styles.flagEmoji}>🇬🇭</Text>
              <Text style={[styles.ghanaBadgeText, { color: colors.primary }]}>
                GHANA DEVELOPER NETWORK
              </Text>
            </View>

            <Text style={[styles.welcomeTitle, { color: colors.text }]}>
              Welcome <Text style={{ color: colors.primary }}>Back</Text>
            </Text>
            <Text style={[styles.welcomeSubtitle, { color: colors.textSecondary }]}>
              Sign in to your DevCircle account to access communities, code & events
            </Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {error ? (
              <View style={[styles.errorBox, { borderColor: `${colors.danger}40` }]}>
                <Ionicons name="alert-circle" size={18} color={colors.danger} />
                <Text style={[styles.errorBannerText, { color: colors.danger }]}>{error}</Text>
              </View>
            ) : null}

            <Input
              label="Email Address or Username"
              placeholder="kofi@devcircle.gh"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                setError('');
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              leftIcon={<Ionicons name="mail-outline" size={18} color={colors.textTertiary} />}
            />

            <Input
              label="Password"
              placeholder="••••••••••••"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                setError('');
              }}
              isPassword={true}
              leftIcon={<Ionicons name="lock-closed-outline" size={18} color={colors.textTertiary} />}
            />

            {/* Remember Me & Forgot Password */}
            <View style={styles.optionsRow}>
              <TouchableOpacity
                style={styles.rememberMeRow}
                activeOpacity={0.7}
                onPress={() => setRememberMe(!rememberMe)}>
                <View
                  style={[
                    styles.checkbox,
                    {
                      backgroundColor: rememberMe ? colors.primary : colors.inputBackground,
                      borderColor: rememberMe ? colors.primary : colors.cardBorder,
                    },
                  ]}>
                  {rememberMe && (
                    <Ionicons name="checkmark" size={13} color="#07111F" />
                  )}
                </View>
                <Text style={[styles.rememberMeText, { color: colors.textSecondary }]}>
                  Remember me
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => router.push('/forgot-password')}
                activeOpacity={0.7}>
                <Text style={[styles.forgotPasswordText, { color: colors.primary }]}>
                  Forgot Password?
                </Text>
              </TouchableOpacity>
            </View>

            {/* Primary Sign In Button */}
            <Button
              title="Sign In"
              onPress={handleSignIn}
              variant="primary"
              size="lg"
              loading={loading}
              fullWidth={true}
              style={{ marginTop: Spacing.xs }}
              rightIcon={<Ionicons name="log-in-outline" size={18} color="#07111F" />}
            />

            {/* Quick Demo Login Card */}
            <TouchableOpacity
              style={[
                styles.demoLoginBtn,
                {
                  backgroundColor: colors.inputBackground,
                  borderColor: `${colors.primary}40`,
                },
              ]}
              onPress={handleDemoSignIn}
              activeOpacity={0.8}>
              <View style={[styles.demoFlashIcon, { backgroundColor: `${colors.primary}20` }]}>
                <Ionicons name="flash" size={14} color={colors.primary} />
              </View>
              <View style={styles.demoTextWrap}>
                <Text style={[styles.demoLoginText, { color: colors.text }]}>
                  Instant Demo Sign In
                </Text>
                <Text style={[styles.demoLoginSubtext, { color: colors.textTertiary }]}>
                  Pre-fills Kofi Mensah (Senior Full-Stack Lead)
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={colors.primary} />
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.dividerRow}>
              <View style={[styles.dividerLine, { backgroundColor: colors.cardBorder }]} />
              <Text style={[styles.dividerText, { color: colors.textTertiary }]}>
                OR CONTINUE WITH
              </Text>
              <View style={[styles.dividerLine, { backgroundColor: colors.cardBorder }]} />
            </View>

            {/* OAuth Buttons */}
            <View style={styles.oauthContainer}>
              <TouchableOpacity
                style={[
                  styles.oauthButton,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.cardBorder,
                  },
                ]}
                activeOpacity={0.7}
                onPress={() => handleSocialSignIn('GitHub')}>
                <Ionicons name="logo-github" size={20} color={colors.text} />
                <Text style={[styles.oauthButtonText, { color: colors.text }]}>GitHub</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.oauthButton,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.cardBorder,
                  },
                ]}
                activeOpacity={0.7}
                onPress={() => handleSocialSignIn('Google')}>
                <Ionicons name="logo-google" size={19} color="#EA4335" />
                <Text style={[styles.oauthButtonText, { color: colors.text }]}>Google</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Footer Create Account */}
          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: colors.textSecondary }]}>
              Don&apos;t have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => router.push('/register')} activeOpacity={0.7}>
              <Text style={[styles.createAccountLink, { color: colors.primary }]}>
                Create Account
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeToggleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  ghanaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
    borderWidth: 1,
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  flagEmoji: {
    fontSize: 13,
  },
  ghanaBadgeText: {
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  welcomeTitle: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 4,
  },
  welcomeSubtitle: {
    fontSize: 13.5,
    textAlign: 'center',
    lineHeight: 19,
    maxWidth: 320,
  },
  form: {
    width: '100%',
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.12)',
    borderWidth: 1,
    borderRadius: Radius.md,
    padding: 12,
    marginBottom: Spacing.md,
  },
  errorBannerText: {
    fontSize: 13,
    fontWeight: '500',
    flex: 1,
  },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
    marginTop: 2,
  },
  rememberMeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rememberMeText: {
    fontSize: 13,
  },
  forgotPasswordText: {
    fontSize: 13,
    fontWeight: '600',
  },
  demoLoginBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: Radius.lg,
    borderWidth: 1.5,
    marginTop: Spacing.md,
    gap: 10,
  },
  demoFlashIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  demoTextWrap: {
    flex: 1,
  },
  demoLoginText: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  demoLoginSubtext: {
    fontSize: 11,
    marginTop: 1,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.lg,
    gap: Spacing.md,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  oauthContainer: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  oauthButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  oauthButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.xxl,
  },
  footerText: {
    fontSize: 14,
  },
  createAccountLink: {
    fontSize: 14,
    fontWeight: '700',
  },
});
