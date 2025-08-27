import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../theme';

const LoginScreen: React.FC = () => {
  const theme = useTheme();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      setErrorMsg('Email and password are required');
      return;
    }
    try {
      setLoading(true);
      setErrorMsg('');
      await login(email.trim(), password);
    } catch (err: any) {
      const message = err?.message || 'Login failed. Please try again.';
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <Text style={[styles.title, { color: theme.colors.text }]}>Welcome</Text>

      <Text style={[styles.label, { color: theme.colors.text }]}>Email</Text>
      <TextInput
        style={[
          styles.input,
          { color: theme.colors.text, borderColor: theme.colors.border },
        ]}
        placeholder="Enter email"
        placeholderTextColor={theme.colors.textSecondary}
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        accessible
        accessibilityLabel="Email input"
        testID="emailInput"
      />

      <Text style={[styles.label, { color: theme.colors.text }]}>Password</Text>
      <TextInput
        style={[
          styles.input,
          { color: theme.colors.text, borderColor: theme.colors.border },
        ]}
        placeholder="Enter password"
        placeholderTextColor={theme.colors.textSecondary}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        accessible
        accessibilityLabel="Password input"
        testID="passwordInput"
      />

      {errorMsg !== '' && (
        <Text
          style={[styles.error, { color: 'red' }]}
          accessibilityRole="alert"
        >
          {errorMsg}
        </Text>
      )}

      <Pressable
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: theme.colors.primary },
          pressed && { opacity: 0.8 },
        ]}
        onPress={handleLogin}
        disabled={loading}
        accessibilityRole="button"
        accessibilityLabel="Login button"
        accessibilityHint="Logs into the app"
        testID="loginButton"
      >
        {loading ? (
          <ActivityIndicator color="#ffffff" />
        ) : (
          <Text style={[styles.buttonText, { color: '#ffffff' }]}>Login</Text>
        )}
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  title: { fontSize: 32, fontWeight: '700', marginBottom: 32 },
  label: { fontSize: 16, marginBottom: 4 },
  input: { borderWidth: 1, borderRadius: 4, padding: 12, marginBottom: 16 },
  error: { marginBottom: 16, fontSize: 14 },
  button: { paddingVertical: 14, borderRadius: 4, alignItems: 'center' },
  buttonText: { fontSize: 16, fontWeight: '600' },
});

export default LoginScreen;
