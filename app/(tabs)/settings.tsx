import { useState } from 'react';
import { useRouter } from 'expo-router';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { LogOut, User, Info } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/context/AuthContext';
import { colors, fonts, fontSize, spacing, radius } from '@/constants/theme';

export default function SettingsTab() {
  const router = useRouter();
  const { user, profileName, logout } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);

  const name = profileName;
  const email = user?.email || '';

  const handleLogout = async () => {
    setLoggingOut(true);
    await logout();
    setLoggingOut(false);
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>सेटिङ</Text>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <User size={32} color={colors.white} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{name || 'प्रयोगकर्ता'}</Text>
            <Text style={styles.profileEmail}>{email}</Text>
          </View>
        </View>

        <Pressable
          onPress={handleLogout}
          disabled={loggingOut}
          style={({ pressed }) => [styles.logoutButton, pressed && styles.pressed]}
        >
          <LogOut size={20} color={colors.error[600]} />
          <Text style={styles.logoutText}>लगआउट गर्नुहोस्</Text>
        </Pressable>

        <View style={styles.infoBox}>
          <Info size={16} color={colors.primary[700]} />
          <Text style={styles.infoText}>मेरो पारिवारिक संसार — Version 1.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    padding: spacing.lg,
  },
  header: {
    marginBottom: spacing.lg,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: fontSize.xxl,
    color: colors.neutral[900],
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: radius.full,
    backgroundColor: colors.primary[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.lg,
    color: colors.neutral[900],
  },
  profileEmail: {
    fontFamily: fonts.regular,
    fontSize: fontSize.sm,
    color: colors.neutral[500],
    marginTop: 2,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.lg,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.error[100],
    borderRadius: radius.md,
    paddingVertical: 14,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  logoutText: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.md,
    color: colors.error[600],
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: 'auto',
    paddingTop: spacing.xl,
  },
  infoText: {
    fontFamily: fonts.regular,
    fontSize: fontSize.sm,
    color: colors.neutral[500],
  },
});
