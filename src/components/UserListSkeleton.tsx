import React, { useRef, useEffect } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { useTheme } from '../theme';

const UserListSkeleton: React.FC = () => {
  const theme = useTheme();
  const opacity = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.5, duration: 800, useNativeDriver: true })
      ])
    ).start();
  }, [opacity]);

  return (
    <Animated.View style={[styles.container, { opacity }]}>
      <View style={[styles.avatarPlaceholder, { backgroundColor: theme.colors.placeholder }]} />
      <View style={styles.textContainer}>
        <View style={[styles.textPlaceholder, { width: '50%', backgroundColor: theme.colors.placeholder }]} />
        <View style={[styles.textPlaceholder, { width: '70%', backgroundColor: theme.colors.placeholder, marginTop: 6 }]} />
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  avatarPlaceholder: { width: 48, height: 48, borderRadius: 24, marginRight: 12 },
  textContainer: { flex: 1 },
  textPlaceholder: { height: 10, borderRadius: 4 }
});

export default UserListSkeleton;
