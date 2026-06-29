import { Ionicons } from '@expo/vector-icons';
import { Drawer } from 'expo-router/drawer';
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItem,
} from '@react-navigation/drawer';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../../constants/Colors';

function CustomDrawerContent(props: DrawerContentComponentProps) {
  const activeRouteName = props.state.routeNames[props.state.index];

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.container}>
      <Text style={styles.title}>Drawer Menus</Text>

      <DrawerItem
        label="Home"
        focused={activeRouteName === '(tabs)'}
        activeBackgroundColor="#EDE7FB"
        activeTintColor={Colors.primary}
        inactiveTintColor={Colors.textPrimary}
        icon={({ color, size }) => (
          <Ionicons name="home-outline" size={size} color={color} />
        )}
        labelStyle={styles.itemLabel}
        style={styles.itemWrapper}
        onPress={() => props.navigation.navigate('(tabs)')}
      />

      <DrawerItem
        label="Settings"
        focused={activeRouteName === 'settings'}
        activeBackgroundColor="#EDE7FB"
        activeTintColor={Colors.primary}
        inactiveTintColor={Colors.textPrimary}
        icon={({ color, size }) => (
          <Ionicons name="settings-outline" size={size} color={color} />
        )}
        labelStyle={styles.itemLabel}
        style={styles.itemWrapper}
        onPress={() => props.navigation.navigate('settings')}
      />
    </DrawerContentScrollView>
  );
}

export default function DrawerLayout() {
  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: { width: '78%' },
      }}
    >
      <Drawer.Screen name="(tabs)" options={{ title: 'Home' }} />
      <Drawer.Screen name="settings" options={{ title: 'Settings' }} />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
    paddingHorizontal: 20,
    marginBottom: 24,
    marginTop: 40,
  },
  itemWrapper: {
    borderRadius: 15,
    marginHorizontal: 12,
    marginVertical: 4,
  },
  itemLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
});