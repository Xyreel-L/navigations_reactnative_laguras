import { Pressable, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import type { Doctor } from '../data/doctors';

type PersonRowProps = {
  doctor: Doctor;
};

// Helper to compute initials, stripping out common prefixes
function getInitials(name: string): string {
  // Remove "Doc", "Dr.", case-insensitive
  const cleaned = name.replace(/^(Doc|Dr\.?)\s+/i, '');
  return cleaned
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase();
}

export default function PersonRow({ doctor }: PersonRowProps) {
  const initials = getInitials(doctor.name);

  return (
    <View style={styles.row}>
      <View style={styles.avatarWrapper}>
        <View style={styles.avatar}>
          <Text style={styles.avatarInitials}>{initials}</Text>
        </View>
        {doctor.isActive && <View style={styles.activeDot} />}
      </View>

      <View style={styles.textBlock}>
        <Text style={styles.name}>{doctor.name}</Text>
        <Text style={styles.specialization}>{doctor.specialization}</Text>
      </View>

      <Pressable hitSlop={10} style={styles.messageButton}>
        <Ionicons
          name="chatbubble-ellipses-outline"
          size={20}
          color={Colors.accentBlue}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  avatarWrapper: {
    marginRight: 14,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.iconAccount,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  activeDot: {
    position: 'absolute',
    bottom: 0,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.activeGreen,
    borderWidth: 2,
    borderColor: '#fff',
  },
  textBlock: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  specialization: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  messageButton: {
    padding: 6,
  },
});
