import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Sun, Sunset, Moon, Heart, Users, CalendarDays } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/context/AuthContext';
import { colors, fonts, fontSize, spacing, radius, nepaliWeekdays } from '@/constants/theme';

export default function HomeTab() {
  const { user, profileName, members } = useAuth();

  const name = profileName;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'शुभ प्रभात' : hour < 17 ? 'नमस्ते' : 'शुभ साँझ';
  const GreetingIcon = hour < 12 ? Sun : hour < 17 ? Sunset : Moon;

  const today = new Date();
  const dateStr = nepaliWeekdays[today.getDay()];

  return (
    <LinearGradient
      colors={[colors.primary[700], colors.primary[500]]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.greetingRow}>
              <GreetingIcon size={26} color={colors.white} />
              <Text style={styles.greeting}>{greeting},</Text>
            </View>
            <Text style={styles.userName}>
              {name || 'साथी'}
            </Text>
            <View style={styles.dateRow}>
              <CalendarDays size={14} color="rgba(255,255,255,0.8)" />
              <Text style={styles.dateText}>{dateStr}</Text>
            </View>
          </View>

          <View style={styles.content}>
            <View style={styles.quoteCard}>
              <Heart size={24} color={colors.accent[600]} />
              <Text style={styles.quoteText}>
                परिवार त्यो हो जहाँ जीवन सुरु हुन्छ र माया कहिल्यै नसकिन्छ।
              </Text>
            </View>

            <View style={styles.statRow}>
              <View style={styles.statCard}>
                <View style={[styles.statIcon, { backgroundColor: colors.primary[100] }]}>
                  <Users size={22} color={colors.primary[700]} />
                </View>
                <Text style={styles.statLabel}>परिवारका सदस्य</Text>
                <Text style={styles.statValue}>{members.length} जना</Text>
              </View>
              <View style={styles.statCard}>
                <View style={[styles.statIcon, { backgroundColor: colors.secondary[100] }]}>
                  <Heart size={22} color={colors.secondary[700]} />
                </View>
                <Text style={styles.statLabel}>आजको माया</Text>
                <Text style={styles.statValue}>साटासाट गर्नुहोस्</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: spacing.xl,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  greeting: {
    fontFamily: fonts.regular,
    fontSize: fontSize.lg,
    color: 'rgba(255,255,255,0.9)',
  },
  userName: {
    fontFamily: fonts.bold,
    fontSize: fontSize.title,
    color: colors.white,
    marginTop: spacing.xs,
    lineHeight: 40,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: spacing.sm,
  },
  dateText: {
    fontFamily: fonts.medium,
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    flex: 1,
    backgroundColor: colors.background,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },
  quoteCard: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  quoteText: {
    fontFamily: fonts.medium,
    fontSize: fontSize.md,
    color: colors.neutral[700],
    textAlign: 'center',
    lineHeight: 24,
  },
  statRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.md,
    alignItems: 'center',
    gap: spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statLabel: {
    fontFamily: fonts.medium,
    fontSize: fontSize.sm,
    color: colors.neutral[700],
    textAlign: 'center',
  },
  statValue: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.sm,
    color: colors.primary[700],
    textAlign: 'center',
  },
});
