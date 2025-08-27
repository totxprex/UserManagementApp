import React, { useRef, useEffect } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { useTheme } from '../theme';

const UserDetailSkeleton: React.FC = () => {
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
      <View style={[styles.textPlaceholder, { backgroundColor: theme.colors.placeholder }]} />
      <View style={[styles.textPlaceholder, { width: '60%', backgroundColor: theme.colors.placeholder }]} />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', padding: 32 },
  avatarPlaceholder: { width: 120, height: 120, borderRadius: 60, marginBottom: 16 },
  textPlaceholder: { height: 12, borderRadius: 4, width: '40%', marginBottom: 8 }
});

export default UserDetailSkeleton;
