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

const DEVELOPER_ROLES = [
  'Full-Stack',
  'Frontend / Mobile',
  'Backend / API',
  'AI / Data Science',
  'DevOps / Cloud',
  'UI/UX Design',
  'Student / Campus',
];

export default function RegisterScreen() {
  const router = useRouter();
  const { login, updateCurrentUser, colors, themeMode, toggleTheme } = useDevCircle();

  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [selectedRole, setSelectedRole] = useState('Full-Stack');
  const [techStack, setTechStack] = useState('TypeScript, React Native');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Compute password strength
  const getPasswordStrength = () => {
    if (!password) return { label: '', color: colors.border, progress: 0 };
    if (password.length < 6) return { label: 'Weak (min 6 chars)', color: '#EF4444', progress: 0.33 };
    if (password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password)) {
      return { label: 'Strong password', color: colors.primary, progress: 1 };
    }
    return { label: 'Good password', color: '#F59E0B', progress: 0.66 };
  };

  const strength = getPasswordStrength();

  const handleRegister = () => {
    setError('');

    if (!fullName.trim()) {
      setError('Please enter your full name');
      return;
    }
    if (!username.trim() || username.trim().length < 3) {
      setError('Username must be at least 3 characters');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (!agreedToTerms) {
      setError('Please accept the Terms of Service & DevCircle Code of Conduct');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const parsedSkills = techStack
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      updateCurrentUser({
        name: fullName.trim(),
        username: username.trim().toLowerCase(),
        role: `${selectedRole} Developer`,
        skills: parsedSkills.length > 0 ? parsedSkills : ['TypeScript', 'React Native'],
      });
      login(email.trim(), password);
      router.replace('/(tabs)');
    }, 700);
  };

  const handleGitHubSignUp = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      updateCurrentUser({
        name: 'GitHub Engineer',
        username: 'gh_developer',
        role: 'Open-Source Contributor',
        skills: ['TypeScript', 'Go', 'Docker'],
      });
      login('developer@github.com');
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
          {/* Header */}
          <View style={styles.header}>
            <DevCircleLogo size="md" showText={false} />

            <View style={[styles.ghanaBadge, { backgroundColor: `${colors.primary}15`, borderColor: `${colors.primary}35` }]}>
              <Text style={styles.flagEmoji}>🇬🇭</Text>
              <Text style={[styles.ghanaBadgeText, { color: colors.primary }]}>
                JOIN 5,000+ GHANAIAN DEVELOPERS
              </Text>
            </View>

            <Text style={[styles.title, { color: colors.text }]}>
              Create <Text style={{ color: colors.primary }}>Account</Text>
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Build your presence in the Ghanaian software engineering ecosystem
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

            {/* Developer Role Selector */}
            <Text style={[styles.roleSelectLabel, { color: colors.textSecondary }]}>
              PRIMARY DEVELOPER TRACK
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.rolesRow}>
              {DEVELOPER_ROLES.map((role) => {
                const isSelected = selectedRole === role;
                return (
                  <TouchableOpacity
                    key={role}
                    style={[
                      styles.rolePill,
                      {
                        backgroundColor: isSelected ? colors.primary : colors.inputBackground,
                        borderColor: isSelected ? colors.primary : colors.cardBorder,
                      },
                    ]}
                    activeOpacity={0.7}
                    onPress={() => setSelectedRole(role)}>
                    <Text
                      style={[
                        styles.rolePillText,
                        {
                          color: isSelected ? '#07111F' : colors.textSecondary,
                          fontWeight: isSelected ? '700' : '500',
                        },
                      ]}>
                      {role}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <Input
              label="Full Name"
              placeholder="e.g. Kwame Mensah"
              value={fullName}
              onChangeText={(t) => {
                setFullName(t);
                setError('');
              }}
              leftIcon={<Ionicons name="person-outline" size={18} color={colors.textTertiary} />}
            />

            <Input
              label="Username"
              placeholder="e.g. kwamecodes"
              value={username}
              onChangeText={(t) => {
                setUsername(t.replace(/\s+/g, '').toLowerCase());
                setError('');
              }}
              autoCapitalize="none"
              leftIcon={<Ionicons name="at-outline" size={18} color={colors.textTertiary} />}
            />

            <Input
              label="Email Address"
              placeholder="kwame@devcircle.gh"
              value={email}
              onChangeText={(t) => {
                setEmail(t);
                setError('');
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              leftIcon={<Ionicons name="mail-outline" size={18} color={colors.textTertiary} />}
            />

            <Input
              label="Tech Stack (comma separated)"
              placeholder="e.g. TypeScript, React Native, Go"
              value={techStack}
              onChangeText={setTechStack}
              leftIcon={<Ionicons name="code-slash-outline" size={18} color={colors.textTertiary} />}
            />

            <Input
              label="Password"
              placeholder="At least 6 characters"
              value={password}
              onChangeText={(t) => {
                setPassword(t);
                setError('');
              }}
              isPassword={true}
              leftIcon={<Ionicons name="lock-closed-outline" size={18} color={colors.textTertiary} />}
            />

            {/* Password strength bar */}
            {password ? (
              <View style={styles.strengthBox}>
                <View style={[styles.strengthTrack, { backgroundColor: colors.inputBackground }]}>
                  <View
                    style={[
                      styles.strengthFill,
                      { width: `${strength.progress * 100}%`, backgroundColor: strength.color },
                    ]}
                  />
                </View>
                <Text style={[styles.strengthText, { color: strength.color }]}>
                  {strength.label}
                </Text>
              </View>
            ) : null}

            <Input
              label="Confirm Password"
              placeholder="Re-enter password"
              value={confirmPassword}
              onChangeText={(t) => {
                setConfirmPassword(t);
                setError('');
              }}
              isPassword={true}
              leftIcon={<Ionicons name="shield-checkmark-outline" size={18} color={colors.textTertiary} />}
            />

            {/* Terms & Conditions Checkbox */}
            <TouchableOpacity
              style={styles.termsRow}
              activeOpacity={0.7}
              onPress={() => setAgreedToTerms(!agreedToTerms)}>
              <View
                style={[
                  styles.checkbox,
                  {
                    backgroundColor: agreedToTerms ? colors.primary : colors.inputBackground,
                    borderColor: agreedToTerms ? colors.primary : colors.cardBorder,
                  },
                ]}>
                {agreedToTerms && (
                  <Ionicons name="checkmark" size={13} color="#07111F" />
                )}
              </View>
              <Text style={[styles.termsText, { color: colors.textSecondary }]}>
                I agree to the{' '}
                <Text style={[styles.highlightText, { color: colors.primary }]}>Terms of Service</Text>,{' '}
                <Text style={[styles.highlightText, { color: colors.primary }]}>Privacy Policy</Text>, and{' '}
                <Text style={[styles.highlightText, { color: colors.primary }]}>Ghana Tech Code of Conduct</Text>.
              </Text>
            </TouchableOpacity>

            {/* Submit Button */}
            <Button
              title="Create Developer Account"
              onPress={handleRegister}
              variant="primary"
              size="lg"
              loading={loading}
              fullWidth={true}
              style={{ marginTop: Spacing.sm }}
              rightIcon={<Ionicons name="rocket-outline" size={18} color="#07111F" />}
            />

            {/* Divider */}
            <View style={styles.dividerRow}>
              <View style={[styles.dividerLine, { backgroundColor: colors.cardBorder }]} />
              <Text style={[styles.dividerText, { color: colors.textTertiary }]}>
                OR SIGN UP WITH
              </Text>
              <View style={[styles.dividerLine, { backgroundColor: colors.cardBorder }]} />
            </View>

            {/* GitHub OAuth Button */}
            <TouchableOpacity
              style={[
                styles.githubSignUpBtn,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.cardBorder,
                },
              ]}
              activeOpacity={0.8}
              onPress={handleGitHubSignUp}>
              <Ionicons name="logo-github" size={20} color={colors.text} />
              <Text style={[styles.githubBtnText, { color: colors.text }]}>
                Sign Up with GitHub Developer Profile
              </Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: colors.textSecondary }]}>
              Already have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => router.push('/login')} activeOpacity={0.7}>
              <Text style={[styles.loginLink, { color: colors.primary }]}>Sign In</Text>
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
    marginBottom: Spacing.lg,
  },
  ghanaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
    borderWidth: 1,
    marginTop: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  flagEmoji: {
    fontSize: 13,
  },
  ghanaBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    textAlign: 'center',
    maxWidth: 300,
    lineHeight: 18,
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
  roleSelectLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  rolesRow: {
    gap: 8,
    paddingBottom: Spacing.md,
  },
  rolePill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.full,
    borderWidth: 1.5,
  },
  rolePillText: {
    fontSize: 12,
  },
  strengthBox: {
    marginBottom: Spacing.md,
    marginTop: -Spacing.xs,
  },
  strengthTrack: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 4,
  },
  strengthFill: {
    height: '100%',
    borderRadius: 2,
  },
  strengthText: {
    fontSize: 11,
    fontWeight: '600',
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginVertical: Spacing.md,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  termsText: {
    fontSize: 12,
    flex: 1,
    lineHeight: 17,
  },
  highlightText: {
    fontWeight: '700',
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
  githubSignUpBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  githubBtnText: {
    fontSize: 13.5,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.xl,
  },
  footerText: {
    fontSize: 14,
  },
  loginLink: {
    fontSize: 14,
    fontWeight: '700',
  },
});
