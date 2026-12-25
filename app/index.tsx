import { useRouter } from 'expo-router';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Users, Heart, Home, LogIn, UserPlus, Sparkles, ShieldCheck, MessageCircleHeart } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts, fontSize, spacing, radius } from '@/constants/theme';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={[colors.primary[700], colors.primary[500], colors.secondary[500]]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.logoCircle}>
              <Home size={36} color={colors.white} strokeWidth={2} />
            </View>
            <Text style={styles.appTitle}>मेरो पारिवारिक संसार</Text>
            <Text style={styles.tagline}>आफ्नो परिवारसँग जोडिनुहोस्, प्रेम बाँड्नुहोस्</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.featureRow}>
              <View style={[styles.featureIcon, { backgroundColor: colors.primary[100] }]}>
                <Users size={22} color={colors.primary[700]} />
              </View>
              <View style={styles.featureTextWrap}>
                <Text style={styles.featureTitle}>परिवार जोड्नुहोस्</Text>
                <Text style={styles.featureDesc}>आफ्ना दाजुभाइ, दिदीबहिनी र अरू नातेदारहरू एउटै ठाउँमा</Text>
              </View>
            </View>

            <View style={styles.featureRow}>
              <View style={[styles.featureIcon, { backgroundColor: colors.secondary[100] }]}>
                <MessageCircleHeart size={22} color={colors.secondary[700]} />
              </View>
              <View style={styles.featureTextWrap}>
                <Text style={styles.featureTitle}>कुराकानी गर्नुहोस्</Text>
                <Text style={styles.featureDesc}>परिवारसँग सधैँ सम्पर्कमा रहनुहोस्</Text>
              </View>
            </View>

            <View style={styles.featureRow}>
              <View style={[styles.featureIcon, { backgroundColor: colors.accent[400] + '33' }]}>
                <Heart size={22} color={colors.accent[600]} />
              </View>
              <View style={styles.featureTextWrap}>
                <Text style={styles.featureTitle}>माया बाँड्नुहोस्</Text>
                <Text style={styles.featureDesc}>खुशी, सम्झना र शुभकामना साटासाट गर्नुहोस्</Text>
              </View>
            </View>
          </View>

          <View style={styles.buttonWrap}>
            <Pressable
              onPress={() => router.push('/login')}
              style={({ pressed }) => [styles.button, styles.loginButton, pressed && styles.buttonPressed]}
            >
              <LogIn size={20} color={colors.primary[700]} strokeWidth={2.2} />
              <Text style={styles.loginButtonText}>लगइन गर्नुहोस्</Text>
            </Pressable>

            <Pressable
              onPress={() => router.push('/register')}
              style={({ pressed }) => [styles.button, styles.registerButton, pressed && styles.buttonPressed]}
            >
              <UserPlus size={20} color={colors.white} strokeWidth={2.2} />
              <Text style={styles.registerButtonText}>नयाँ खाता खोल्नुहोस्</Text>
            </Pressable>
          </View>

          <View style={styles.footer}>
            <ShieldCheck size={16} color={colors.white} />
            <Text style={styles.footerText}>तपाईंको जानकारी सुरक्षित छ</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginTop: spacing.xl,
    marginBottom: spacing.xl,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  appTitle: {
    fontFamily: fonts.bold,
    fontSize: fontSize.title,
    color: colors.white,
    textAlign: 'center',
    lineHeight: 40,
  },
  tagline: {
    fontFamily: fonts.regular,
    fontSize: fontSize.md,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    marginTop: spacing.sm,
    lineHeight: 22,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  featureIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureTextWrap: {
    flex: 1,
  },
  featureTitle: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.lg,
    color: colors.neutral[900],
    lineHeight: 24,
  },
  featureDesc: {
    fontFamily: fonts.regular,
    fontSize: fontSize.sm,
    color: colors.neutral[500],
    marginTop: 2,
    lineHeight: 20,
  },
  buttonWrap: {
    marginTop: spacing.xl,
    gap: spacing.md,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: 16,
    borderRadius: radius.md,
  },
  buttonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  loginButton: {
    backgroundColor: colors.white,
  },
  loginButtonText: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.lg,
    color: colors.primary[700],
  },
  registerButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.6)',
  },
  registerButtonText: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.lg,
    color: colors.white,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.xl,
  },
  footerText: {
    fontFamily: fonts.medium,
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.85)',
  },
});
