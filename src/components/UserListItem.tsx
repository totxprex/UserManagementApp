import React from 'react';
import { Pressable, Image, Text, StyleSheet } from 'react-native';
import { User } from '../types';
import { useTheme } from '../theme';

interface UserListItemProps {
  user: User;
  onPress: () => void;
}

const UserListItem: React.FC<UserListItemProps> = ({ user, onPress }) => {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        { backgroundColor: pressed ? theme.colors.card : 'transparent' }
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${user.first_name} ${user.last_name}, ${user.email}`}
      accessibilityHint="Tap to view user details"
    >
      <Image
        source={{ uri: user.avatar }}
        style={styles.avatar}
        accessible
        accessibilityLabel={`${user.first_name} ${user.last_name}'s avatar`}
      />
      <Text style={[styles.name, { color: theme.colors.text }]}>
        {user.first_name} {user.last_name}
      </Text>
      <Text style={[styles.email, { color: theme.colors.textSecondary }]}>
        {user.email}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 16 },
  avatar: { width: 48, height: 48, borderRadius: 24, marginRight: 12 },
  name: { fontSize: 16, fontWeight: '500' },
  email: { fontSize: 14, marginLeft: 6 }
});

export default UserListItem;
