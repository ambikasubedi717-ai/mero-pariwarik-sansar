import { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  Modal,
  TextInput,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import { UserPlus, X, Phone, Trash2, Users } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/context/AuthContext';
import { colors, fonts, fontSize, spacing, radius } from '@/constants/theme';

const RELATIONS = ['आमा', 'बुबा', 'दाजु', 'भाइ', 'दिदी', 'बहिनी', 'छोरा', 'छोरी', 'लोग्ने', 'स्त्री', 'हजुरआमा', 'हजुरबुबा', 'अन्य'];

export default function FamilyTab() {
  const { members, loadingMembers, addMember, removeMember } = useAuth();
  const [modalVisible, setModalVisible] = useState(false);
  const [name, setName] = useState('');
  const [relation, setRelation] = useState(RELATIONS[0]);
  const [phone, setPhone] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleAdd = async () => {
    setError('');
    if (!name.trim()) {
      setError('कृपया सदस्यको नाम लेख्नुहोस्।');
      return;
    }
    setSaving(true);
    try {
      await addMember(name, relation, phone);
      setModalVisible(false);
      setName('');
      setRelation(RELATIONS[0]);
      setPhone('');
    } catch {
      setError('सदस्य जोड्न सकिएन। फेरि प्रयास गर्नुहोस्।');
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = (id: string) => {
    removeMember(id).catch(() => {});
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>परिवारका सदस्यहरू</Text>
        <Text style={styles.subtitle}>
          {members.length > 0
            ? `${members.length} जना सदस्य छन्`
            : 'आफ्ना परिवारका सदस्यहरू जोड्नुहोस्'}
        </Text>
      </View>

      {loadingMembers ? (
        <View style={styles.centerWrap}>
          <ActivityIndicator color={colors.primary[600]} />
        </View>
      ) : members.length === 0 ? (
        <View style={styles.emptyWrap}>
          <View style={styles.emptyIcon}>
            <Users size={40} color={colors.primary[500]} />
          </View>
          <Text style={styles.emptyTitle}>अझै कोही छैन</Text>
          <Text style={styles.emptyDesc}>
            तलको बटन थिचेर आफ्ना परिवारका सदस्यहरू जोड्न सुरु गर्नुहोस्।
          </Text>
        </View>
      ) : (
        <FlatList
          data={members}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View style={styles.memberCard}>
              <View style={styles.memberAvatar}>
                <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
              </View>
              <View style={styles.memberInfo}>
                <Text style={styles.memberName}>{item.name}</Text>
                <Text style={styles.memberRelation}>{item.relation}</Text>
                {item.phone ? (
                  <View style={styles.phoneRow}>
                    <Phone size={12} color={colors.neutral[400]} />
                    <Text style={styles.memberPhone}>{item.phone}</Text>
                  </View>
                ) : null}
              </View>
              <Pressable
                onPress={() => handleRemove(item.id)}
                hitSlop={10}
                style={styles.deleteButton}
              >
                <Trash2 size={20} color={colors.error[500]} />
              </Pressable>
            </View>
          )}
        />
      )}

      <Pressable
        onPress={() => setModalVisible(true)}
        style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}
      >
        <UserPlus size={22} color={colors.white} />
        <Text style={styles.fabText}>सदस्य जोड्नुहोस्</Text>
      </Pressable>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>नयाँ सदस्य जोड्नुहोस्</Text>
              <Pressable onPress={() => setModalVisible(false)} hitSlop={10}>
                <X size={24} color={colors.neutral[500]} />
              </Pressable>
            </View>

            <Text style={styles.label}>नाम</Text>
            <TextInput
              style={styles.input}
              placeholder="उदाहरण: सीता शर्मा"
              placeholderTextColor={colors.neutral[400]}
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.label}>नाता</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsRow}
            >
              {RELATIONS.map((r) => (
                <Pressable
                  key={r}
                  onPress={() => setRelation(r)}
                  style={[
                    styles.chip,
                    relation === r && styles.chipActive,
                  ]}
                >
                  <Text style={[styles.chipText, relation === r && styles.chipTextActive]}>
                    {r}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>

            <Text style={styles.label}>फोन नम्बर (ऐच्छिक)</Text>
            <TextInput
              style={styles.input}
              placeholder="९८XXXXXXXX"
              placeholderTextColor={colors.neutral[400]}
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />

            {error ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <Pressable
              onPress={handleAdd}
              disabled={saving}
              style={({ pressed }) => [
                styles.saveButton,
                pressed && styles.savePressed,
                saving && styles.saveDisabled,
              ]}
            >
              {saving ? (
                <ActivityIndicator color={colors.white} />
              ) : (
                <Text style={styles.saveText}>जोड्नुहोस्</Text>
              )}
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: fontSize.xxl,
    color: colors.neutral[900],
  },
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: fontSize.md,
    color: colors.neutral[500],
    marginTop: 2,
  },
  centerWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
    paddingBottom: 80,
  },
  emptyIcon: {
    width: 96,
    height: 96,
    borderRadius: radius.full,
    backgroundColor: colors.primary[100],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  emptyTitle: {
    fontFamily: fonts.bold,
    fontSize: fontSize.xl,
    color: colors.neutral[900],
  },
  emptyDesc: {
    fontFamily: fonts.regular,
    fontSize: fontSize.md,
    color: colors.neutral[500],
    textAlign: 'center',
    lineHeight: 24,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 120,
    gap: spacing.sm,
  },
  memberCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  memberAvatar: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    backgroundColor: colors.primary[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: fonts.bold,
    fontSize: fontSize.lg,
    color: colors.primary[700],
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.lg,
    color: colors.neutral[900],
  },
  memberRelation: {
    fontFamily: fonts.medium,
    fontSize: fontSize.sm,
    color: colors.secondary[700],
    marginTop: 1,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  memberPhone: {
    fontFamily: fonts.regular,
    fontSize: fontSize.sm,
    color: colors.neutral[500],
  },
  deleteButton: {
    padding: spacing.sm,
  },
  fab: {
    position: 'absolute',
    bottom: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
    backgroundColor: colors.primary[600],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderRadius: radius.md,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  fabPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  fabText: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.lg,
    color: colors.white,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  modalTitle: {
    fontFamily: fonts.bold,
    fontSize: fontSize.xl,
    color: colors.neutral[900],
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: fontSize.sm,
    color: colors.neutral[700],
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  input: {
    borderWidth: 1.5,
    borderColor: colors.neutral[200],
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.neutral[50],
    height: 50,
    fontFamily: fonts.regular,
    fontSize: fontSize.md,
    color: colors.neutral[900],
  },
  chipsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    flexWrap: 'wrap',
    paddingRight: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.full,
    backgroundColor: colors.neutral[100],
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  chipActive: {
    backgroundColor: colors.primary[100],
    borderColor: colors.primary[600],
  },
  chipText: {
    fontFamily: fonts.medium,
    fontSize: fontSize.sm,
    color: colors.neutral[600],
  },
  chipTextActive: {
    color: colors.primary[700],
  },
  errorBox: {
    backgroundColor: colors.error[100],
    borderRadius: radius.sm,
    padding: spacing.md,
    marginTop: spacing.md,
  },
  errorText: {
    fontFamily: fonts.medium,
    fontSize: fontSize.sm,
    color: colors.error[700],
    lineHeight: 20,
  },
  saveButton: {
    backgroundColor: colors.primary[600],
    borderRadius: radius.md,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.lg,
  },
  savePressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  saveDisabled: {
    opacity: 0.7,
  },
  saveText: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.lg,
    color: colors.white,
  },
});
