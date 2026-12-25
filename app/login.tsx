import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'expo-router';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Mail, Lock, ArrowLeft, Eye, EyeOff, LogIn } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts, fontSize, spacing, radius } from '@/constants/theme';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setError('');

    if (!email.trim() || !password) {
      setError('कृपया इमेल र पासवर्ड भर्नुहोस्।');
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      router.replace('/(tabs)');
    } catch (err) {
      const code = (err as { code?: string }).code || '';
      if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
        setError('इमेल वा पासवर्ड गलत छ। फेरि प्रयास गर्नुहोस्।');
      } else if (code === 'auth/too-many-requests') {
        setError('धेरै पटक प्रयास भयो। अलि बेरपछि फेरि प्रयास गर्नुहोस्।');
      } else {
        setError('लगइन गर्न सकिएन। इन्टरनेट जडान जाँच्नुहोस्।');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={[colors.primary[700], colors.primary[500]]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.flex}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Pressable onPress={() => router.back()} style={styles.backButton}>
              <ArrowLeft size={22} color={colors.white} />
              <Text style={styles.backText}>पछाडि</Text>
            </Pressable>

            <View style={styles.header}>
              <View style={styles.iconCircle}>
                <LogIn size={30} color={colors.primary[700]} strokeWidth={2.2} />
              </View>
              <Text style={styles.title}>फेरि स्वागत छ!</Text>
              <Text style={styles.subtitle}>आफ्नो खातामा लगइन गर्नुहोस्</Text>
            </View>

            <View style={styles.card}>
              <View style={styles.inputWrap}>
                <Text style={styles.label}>इमेल</Text>
                <View style={styles.inputRow}>
                  <Mail size={20} color={colors.neutral[400]} />
                  <TextInput
                    style={styles.input}
                    placeholder="तपाईंको इमेल"
                    placeholderTextColor={colors.neutral[400]}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                  />
                </View>
              </View>

              <View style={styles.inputWrap}>
                <Text style={styles.label}>पासवर्ड</Text>
                <View style={styles.inputRow}>
                  <Lock size={20} color={colors.neutral[400]} />
                  <TextInput
                    style={styles.input}
                    placeholder="तपाईंको पासवर्ड"
                    placeholderTextColor={colors.neutral[400]}
                    secureTextEntry={!showPassword}
                    value={password}
                    onChangeText={setPassword}
                  />
                  <Pressable
                    onPress={() => setShowPassword(!showPassword)}
                    hitSlop={12}
                  >
                    {showPassword ? (
                      <EyeOff size={20} color={colors.neutral[400]} />
                    ) : (
                      <Eye size={20} color={colors.neutral[400]} />
                    )}
                  </Pressable>
                </View>
              </View>

              {error ? (
                <View style={styles.errorBox}>
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              ) : null}

              <Pressable
                onPress={handleLogin}
                disabled={loading}
                style={({ pressed }) => [
                  styles.button,
                  pressed && styles.buttonPressed,
                  loading && styles.buttonDisabled,
                ]}
              >
                {loading ? (
                  <ActivityIndicator color={colors.white} />
                ) : (
                  <Text style={styles.buttonText}>लगइन गर्नुहोस्</Text>
                )}
              </Pressable>
            </View>

            <View style={styles.registerWrap}>
              <Text style={styles.registerText}>खाता छैन?</Text>
              <Pressable onPress={() => router.push('/register')}>
                <Text style={styles.registerLink}>नयाँ खाता खोल्नुहोस्</Text>
              </Pressable>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  gradient: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
    alignSelf: 'flex-start',
  },
  backText: {
    fontFamily: fonts.medium,
    fontSize: fontSize.md,
    color: colors.white,
  },
  header: {
    alignItems: 'center',
    marginVertical: spacing.xl,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: radius.full,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: fontSize.xxl,
    color: colors.white,
  },
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: fontSize.md,
    color: 'rgba(255,255,255,0.9)',
    marginTop: spacing.xs,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  inputWrap: {
    marginBottom: spacing.md,
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: fontSize.sm,
    color: colors.neutral[700],
    marginBottom: spacing.sm,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderWidth: 1.5,
    borderColor: colors.neutral[200],
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.neutral[50],
    height: 52,
  },
  input: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: fontSize.md,
    color: colors.neutral[900],
  },
  errorBox: {
    backgroundColor: colors.error[100],
    borderRadius: radius.sm,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  errorText: {
    fontFamily: fonts.medium,
    fontSize: fontSize.sm,
    color: colors.error[700],
    lineHeight: 20,
  },
  button: {
    backgroundColor: colors.primary[600],
    borderRadius: radius.md,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
  },
  buttonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.lg,
    color: colors.white,
  },
  registerWrap: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xl,
  },
  registerText: {
    fontFamily: fonts.regular,
    fontSize: fontSize.md,
    color: 'rgba(255,255,255,0.9)',
  },
  registerLink: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.md,
    color: colors.white,
    textDecorationLine: 'underline',
  },
});
