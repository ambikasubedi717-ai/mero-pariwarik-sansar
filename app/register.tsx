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
import { User, Mail, Lock, Phone, ArrowLeft, Eye, EyeOff, UserPlus } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts, fontSize, spacing, radius } from '@/constants/theme';

export default function RegisterScreen() {
  const router = useRouter();
  const { register } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async () => {
    setError('');

    if (!fullName.trim()) {
      setError('कृपया पूरा नाम लेख्नुहोस्।');
      return;
    }
    if (!email.trim()) {
      setError('कृपया इमेल ठेगाना लेख्नुहोस्।');
      return;
    }
    if (password.length < 6) {
      setError('पासवर्ड कम्तीमा ६ अक्षरको हुनुपर्छ।');
      return;
    }
    if (password !== confirmPassword) {
      setError('पासवर्ड र पुनः पासवर्ड मिलेका छैनन्।');
      return;
    }

    setLoading(true);
    try {
      await register(fullName, email, phone, password);
      router.replace('/(tabs)');
    } catch (err) {
      const code = (err as { code?: string }).code || '';
      if (code === 'auth/email-already-in-use') {
        setError('यो इमेल पहिले नै दर्ता भइसकेको छ। कृपया लगइन गर्नुहोस्।');
      } else if (code === 'auth/invalid-email') {
        setError('इमेल ठेगाना मिलेको छैन। कृपया जाँच्नुहोस्।');
      } else if (code === 'auth/weak-password') {
        setError('पासवर्ड धेरै सानो छ। कम्तीमा ६ अक्षर लामो हुनुपर्छ।');
      } else {
        setError('खाता खोल्न सकिएन। इन्टरनेट जडान जाँच्नुहोस्।');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={[colors.secondary[600], colors.secondary[500]]}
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
                <UserPlus size={30} color={colors.secondary[700]} strokeWidth={2.2} />
              </View>
              <Text style={styles.title}>नयाँ खाता खोल्नुहोस्</Text>
              <Text style={styles.subtitle}>आफ्नो परिवारसँग जोडिनुहोस्</Text>
            </View>

            <View style={styles.card}>
              <View style={styles.inputWrap}>
                <Text style={styles.label}>पूरा नाम</Text>
                <View style={styles.inputRow}>
                  <User size={20} color={colors.neutral[400]} />
                  <TextInput
                    style={styles.input}
                    placeholder="उदाहरण: राम बहादुर शर्मा"
                    placeholderTextColor={colors.neutral[400]}
                    value={fullName}
                    onChangeText={setFullName}
                  />
                </View>
              </View>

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
                <Text style={styles.label}>फोन नम्बर (ऐच्छिक)</Text>
                <View style={styles.inputRow}>
                  <Phone size={20} color={colors.neutral[400]} />
                  <TextInput
                    style={styles.input}
                    placeholder="९८XXXXXXXX"
                    placeholderTextColor={colors.neutral[400]}
                    keyboardType="phone-pad"
                    value={phone}
                    onChangeText={setPhone}
                  />
                </View>
              </View>

              <View style={styles.inputWrap}>
                <Text style={styles.label}>पासवर्ड</Text>
                <View style={styles.inputRow}>
                  <Lock size={20} color={colors.neutral[400]} />
                  <TextInput
                    style={styles.input}
                    placeholder="कम्तीमा ६ अक्षर"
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

              <View style={styles.inputWrap}>
                <Text style={styles.label}>पासवर्ड पुनः लेख्नुहोस्</Text>
                <View style={styles.inputRow}>
                  <Lock size={20} color={colors.neutral[400]} />
                  <TextInput
                    style={styles.input}
                    placeholder="पासवर्ड दोहोर्याउनुहोस्"
                    placeholderTextColor={colors.neutral[400]}
                    secureTextEntry={!showPassword}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                  />
                </View>
              </View>

              {error ? (
                <View style={styles.errorBox}>
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              ) : null}

              <Pressable
                onPress={handleRegister}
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
                  <Text style={styles.buttonText}>खाता खोल्नुहोस्</Text>
                )}
              </Pressable>
            </View>

            <View style={styles.loginWrap}>
              <Text style={styles.loginText}>पहिले नै खाता छ?</Text>
              <Pressable onPress={() => router.push('/login')}>
                <Text style={styles.loginLink}>लगइन गर्नुहोस्</Text>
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
    backgroundColor: colors.secondary[600],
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
  loginWrap: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xl,
  },
  loginText: {
    fontFamily: fonts.regular,
    fontSize: fontSize.md,
    color: 'rgba(255,255,255,0.9)',
  },
  loginLink: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.md,
    color: colors.white,
    textDecorationLine: 'underline',
  },
});
