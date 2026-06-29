import { useState } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import PersonRow from '../../../components/PersonRow';
import { doctors, type Doctor } from '../../../data/doctors';
import { Colors } from '../../../constants/Colors';

export default function PeopleScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const activeDoctors = doctors.filter(
    (doctor) =>
      doctor.isActive &&
      (doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doctor.specialization.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  

  return (
    <View style={styles.container}>
      <View style={styles.searchWrapper}>
        <Ionicons name="search" size={18} color={Colors.textMuted} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search people or specialization"
          placeholderTextColor={Colors.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <Text style={styles.sectionLabel}>ACTIVE NOW ({activeDoctors.length})</Text>

      <FlatList
        data={activeDoctors}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PersonRow doctor={item} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 10,
    marginHorizontal: 16,
    marginTop: 14,
    paddingHorizontal: 12,
    height: 42,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: Colors.textPrimary,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textSecondary,
    letterSpacing: 0.5,
    marginTop: 18,
    marginBottom: 4,
    marginLeft: 16,
  },
  separator: {
    height: 1,
    backgroundColor: Colors.border,
    marginLeft: 82,
  },
});