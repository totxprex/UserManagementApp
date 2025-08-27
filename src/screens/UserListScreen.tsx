import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  RefreshControl,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainStackParamList } from '../navigation/AppNavigator';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../theme';
import { fetchUsers } from '../services/api';
import { User } from '../types';
import UserListItem from '../components/UserListItem';
import UserListSkeleton from '../components/UserListSkeleton';

type UserListNavProp = NativeStackNavigationProp<
  MainStackParamList,
  'UserList'
>;

const UserListScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation<UserListNavProp>();
  const { token } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isOffline, setIsOffline] = useState<boolean>(false);

  const loadUsersPage = async (
    pageToLoad: number,
    isRefresh: boolean = false,
  ) => {
    try {
      if (pageToLoad === 1) {
        isRefresh ? setRefreshing(true) : setLoading(true);
        setErrorMsg('');
      } else {
        setLoadingMore(true);
      }
      const result = await fetchUsers(token, pageToLoad);
      const { users: newUsers, page: currentPage, totalPages: total } = result;
      if (pageToLoad === 1) {
        setUsers(newUsers);
      } else {
        setUsers((prev) => [...prev, ...newUsers]);
      }
      setPage(currentPage);
      setTotalPages(total);
      const allUsers = pageToLoad === 1 ? newUsers : [...users, ...newUsers];
      await AsyncStorage.setItem('users_cache', JSON.stringify(allUsers));
      setIsOffline(false);
    } catch (err: any) {
      if (pageToLoad === 1) {
        const cached = await AsyncStorage.getItem('users_cache');
        if (cached) {
          const cachedUsers: User[] = JSON.parse(cached);
          setUsers(cachedUsers);
          setIsOffline(true);
          setErrorMsg('No internet connection – showing offline data.');
        } else {
          setErrorMsg(
            err?.message || 'Failed to load users. Please try again.',
          );
        }
      } else {
        setErrorMsg('Failed to load more users. Please check your connection.');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    loadUsersPage(1);
  }, []);

  const handleRefresh = () => {
    loadUsersPage(1, true);
  };

  const handleLoadMore = () => {
    if (!loadingMore && !loading && !isOffline && page < totalPages) {
      loadUsersPage(page + 1);
    }
  };

  const retryInitialLoad = () => {
    loadUsersPage(1);
  };

  if (!loading && users.length === 0 && errorMsg) {
    return (
      <View
        style={[styles.centered, { backgroundColor: theme.colors.background }]}
      >
        <Text style={[styles.errorText, { color: theme.colors.text }]}>
          {errorMsg}
        </Text>
        <Text
          style={[styles.link, { color: theme.colors.primary }]}
          onPress={retryInitialLoad}
        >
          Tap to retry
        </Text>
      </View>
    );
  }

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      {isOffline && users.length > 0 && (
        <Text
          style={{ color: 'orange', textAlign: 'center', marginVertical: 4 }}
        >
          {/* Offline mode: showing cached data. */}
        </Text>
      )}

      {loading && users.length === 0 ? (
        <View style={{ paddingHorizontal: 16 }}>
          {Array.from({ length: 6 }).map((_, index) => (
            <UserListSkeleton key={index} />
          ))}
        </View>
      ) : (
        <FlatList
          data={users}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <UserListItem
              user={item}
              onPress={() => navigation.navigate('UserDetail', { user: item })}
            />
          )}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={theme.colors.primary}
            />
          }
          ListEmptyComponent={
            !loading && users.length === 0 ? (
              <Text style={[styles.emptyText, { color: theme.colors.text }]}>
                No users found.
              </Text>
            ) : null
          }
          ListFooterComponent={
            loadingMore ? (
              <ActivityIndicator
                style={{ margin: 16 }}
                color={theme.colors.primary}
              />
            ) : null
          }
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ItemSeparatorComponent={() => (
            <View
              style={{
                height: 1,
                backgroundColor: theme.colors.border,
                marginHorizontal: 16,
              }}
            />
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  errorText: { fontSize: 16, textAlign: 'center', marginBottom: 12 },
  link: { fontSize: 16, textAlign: 'center', textDecorationLine: 'underline' },
  emptyText: { textAlign: 'center', marginTop: 20, fontSize: 16 },
});

export default UserListScreen;
