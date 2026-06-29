import { Pressable, View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/Colors';
import { doctors, type Doctor } from '../data/doctors';
import { router } from 'expo-router';

type MessageRowProps = {
  doctor: Doctor;
  onPress?: (doctor: Doctor) => void;
};

// Helper to compute initials, stripping out common prefixes
function getInitials(name: string): string {
  const cleaned = name.replace(/^(Doc|Dr\.?)\s+/i, '');
  return cleaned
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase();
}

export default function MessageRow({ doctor, onPress }: MessageRowProps) {
  const initials = getInitials(doctor.name);

  function handlePress() {
    if (onPress) {
      onPress(doctor);
    } else {
      // default navigation kung walang onPress prop
      router.push(`/chat/${doctor.id}`);
    }
  }

  return (
    <Pressable style={styles.row} onPress={handlePress}>
      <View style={styles.avatar}>
        <Text style={styles.avatarInitials}>{initials}</Text>
      </View>
      <View style={styles.textBlock}>
        <Text style={styles.name}>{doctor.name}</Text>
        <Text style={styles.preview} numberOfLines={1}>
          {doctor.lastMessage}
        </Text>
      </View>
    </Pressable>
  );
}

// Example usage: ipasa lang ang doctor object na gusto mong ipakita
// <MessageRow doctor={doctors.find(d => d.id === 'calvin-placio')!} />

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.iconAccount,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarInitials: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  textBlock: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  preview: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
});
