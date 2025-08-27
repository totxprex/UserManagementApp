import React, { useEffect, useState } from 'react';
import { View, Text, Image, ActivityIndicator, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RouteProp, useRoute } from '@react-navigation/native';
import { MainStackParamList } from '../navigation/AppNavigator';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../theme';
import { fetchUserDetail } from '../services/api';
import { User } from '../types';
import UserDetailSkeleton from '../components/UserDetailSkeleton';

type UserDetailRouteProp = RouteProp<MainStackParamList, 'UserDetail'>;

const UserDetailScreen: React.FC = () => {
  const theme = useTheme();
  const { token } = useAuth();
  const route = useRoute<UserDetailRouteProp>();
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, _setErrorMsg] = useState<string>('');
  const [isOffline, setIsOffline] = useState<boolean>(false);

  const { user: initialUser } = route.params; // receive the full user
  const [user, setUser] = useState<User | null>(initialUser);

  /* then try to refresh from the API (same as before) */
  const refresh = async () => {
    try {
      const fresh = await fetchUserDetail(token, initialUser.id);
      setUser(fresh);
      await AsyncStorage.setItem(
        `user_${initialUser.id}`,
        JSON.stringify(fresh),
      );
      setIsOffline(false);
    } catch (err) {
      /* if 404 or offline just keep the initial user */
      setIsOffline(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, [initialUser.id]);

  const retry = () => {
    refresh();
  };

  if (loading && !user) {
    return (
      <View
        style={[styles.container, { backgroundColor: theme.colors.background }]}
      >
        <UserDetailSkeleton />
      </View>
    );
  }

  if (!loading && errorMsg !== '' && user === null) {
    return (
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme.colors.background,
            justifyContent: 'center',
            alignItems: 'center',
          },
        ]}
      >
        <Text style={[styles.errorText, { color: theme.colors.text }]}>
          {errorMsg}
        </Text>
        <Text
          style={[styles.linkText, { color: theme.colors.primary }]}
          onPress={retry}
        >
          Retry
        </Text>
      </View>
    );
  }

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      {isOffline && user && (
        <Text
          style={{ color: 'orange', textAlign: 'center', marginVertical: 4 }}
        >
          {/* Offline mode: showing cached data. */}
        </Text>
      )}
      {user ? (
        <View style={styles.content}>
          <Image
            source={{ uri: user.avatar }}
            style={styles.avatar}
            accessible
            accessibilityLabel={`Avatar of ${user.first_name} ${user.last_name}`}
          />
          <Text
            style={[styles.name, { color: theme.colors.text }]}
            accessibilityRole="header"
          >
            {user.first_name} {user.last_name}
          </Text>
          <Text style={[styles.email, { color: theme.colors.textSecondary }]}>
            {user.email}
          </Text>
          <Text style={[styles.id, { color: theme.colors.textSecondary }]}>
            User ID: {user.id}
          </Text>
        </View>
      ) : (
        <ActivityIndicator
          style={{ marginTop: 20 }}
          color={theme.colors.primary}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  content: { alignItems: 'center', marginTop: 32 },
  avatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 16 },
  name: { fontSize: 20, fontWeight: '600', marginBottom: 4 },
  email: { fontSize: 16, marginBottom: 2 },
  id: { fontSize: 14, marginTop: 8 },
  errorText: { fontSize: 16, textAlign: 'center', marginBottom: 8 },
  linkText: {
    fontSize: 16,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
});

export default UserDetailScreen;
