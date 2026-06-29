import { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, GestureResponderEvent } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useNavigation } from 'expo-router';
import { DrawerActions } from '@react-navigation/native';
import { Colors } from '../../constants/Colors';

type SettingRowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  iconBgColor: string;
  label: string;
  value: string;
};

// Reusable row, fully props-driven — the screen below owns the actual
// state (on/off, dark mode option, etc.) and just hands the current
// value + label down to this component to render.
function SettingRow({ icon, iconBgColor, label, value}: SettingRowProps) {
  return (
    <Pressable style={styles.row}>
      <View style={[styles.iconCircle, { backgroundColor: iconBgColor }]}>
        <Ionicons name={icon} size={16} color="#fff" />
      </View>
      <Text style={styles.rowLabel}>{label}</Text>
      <View style={styles.rowValueWrapper}>
        <Text style={styles.rowValue}>{value}</Text>
        <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />
      </View>
    </Pressable>
  );
}

export default function SettingsScreen() {
  const navigation = useNavigation();

  // Each preference is its own bit of state, just like a real settings
  // screen — toggling cycles the value, which re-renders the row above.
  const [activeStatus, setActiveStatus] = useState<boolean>(true);
  const [notificationsOn, setNotificationsOn] = useState<boolean>(true);
  const [darkMode, setDarkMode] = useState<'System' | 'On' | 'Off'>('System');
  const [dataSaver, setDataSaver] = useState<boolean>(false);

  function handleToggleActiveStatus(): void {
    setActiveStatus((prev) => !prev);
  }

  function handleToggleNotifications(): void {
    setNotificationsOn((prev) => !prev);
  }

  function handleToggleDataSaver(): void {
    setDataSaver((prev) => !prev);
  }

  function cycleDarkMode(): void {
    setDarkMode((prev) => (prev === 'System' ? 'On' : prev === 'On' ? 'Off' : 'System'));
  }

  function handleOpenDrawer(): void {
    navigation.dispatch(DrawerActions.openDrawer());
  }

  function handleBackToChats(): void {
    router.replace('/(drawer)/(tabs)');
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={handleOpenDrawer} hitSlop={10}>
          <Ionicons name="menu" size={24} color="#fff" />
        </Pressable>
        <Text style={styles.headerTitle}>Account Settings</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileBlock}>
          <View style={styles.avatar}>
            <Text style={styles.avatarInitials}>XL</Text>
          </View>
          <Text style={styles.profileName}>Xyreel Laguras</Text>
          <View>
            <Text style={styles.editProfile}>Edit Profile</Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>PROFILE</Text>
        <View style={styles.group}>
          <SettingRow
            icon="ellipse"
            iconBgColor="#14B8A6"
            label="Active Status"
            value={'On'}
          />
          <SettingRow
            icon="person"
            iconBgColor={Colors.accentBlue}
            label="Username"
            value="m.me/xyreel"
          />
        </View>

        <Text style={styles.sectionLabel}>PREFERENCES</Text>
        <View style={styles.group}>
          <SettingRow
            icon="notifications"
            iconBgColor={Colors.iconNotif}
            label="Notifications & Sounds"
            value={'On'}
          />
          <SettingRow
            icon="moon"
            iconBgColor={Colors.iconDark}
            label="Dark Mode"
            value={darkMode}
          />
          <SettingRow
            icon="cellular"
            iconBgColor={Colors.iconDataSaver}
            label="Data Saver"
            value={'On'}
          />
        </View>

        <Text style={styles.sectionLabel}>ACCOUNT &amp; LEGAL</Text>
        <View style={styles.group}>
          <SettingRow
            icon="settings"
            iconBgColor={Colors.iconAccount}
            label="Account Settings"
            value=""
          />
          <SettingRow
            icon="flag"
            iconBgColor={Colors.iconReport}
            label="Report Technical Problem"
            value=""
          />
        </View>

        <Pressable style={styles.backButton} onPress={handleBackToChats}>
          <Ionicons name="return-down-back" size={18} color={Colors.accentBlue} />
          <Text style={styles.backButtonText}>Back to Chats</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.primary,
    paddingTop: 54,
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  scrollContent: {
    paddingBottom: 32,
  },
  profileBlock: {
    alignItems: 'center',
    paddingVertical: 28,
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: Colors.accentBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarInitials: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  editProfile: {
    color: Colors.accentBlue,
    fontSize: 14,
    fontWeight: '600',
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textMuted,
    letterSpacing: 0.5,
    marginLeft: 16,
    marginBottom: 6,
    marginTop: 18,
  },
  group: {
    backgroundColor: Colors.background,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  iconCircle: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  rowLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  rowValueWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rowValue: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 15,
  },
  backButtonText: {
    color: Colors.accentBlue,
    fontSize: 14,
    fontWeight: '600',
  },
});