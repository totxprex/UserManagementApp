import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { AuthContext } from '../src/context/AuthContext';
import LoginScreen from '../src/screens/LoginScreen';

describe('LoginScreen', () => {
  it('calls login with correct credentials', async () => {
    const loginMock = jest.fn().mockResolvedValueOnce(undefined);
    const authValue = { token: null, initializing: false, login: loginMock, logout: jest.fn() };

    const { getByTestId } = render(
      <AuthContext.Provider value={authValue as any}>
        <LoginScreen />
      </AuthContext.Provider>
    );

    fireEvent.changeText(getByTestId('emailInput'), 'eve.holt@reqres.in');
    fireEvent.changeText(getByTestId('passwordInput'), 'cityslicka');
    fireEvent.press(getByTestId('loginButton'));

    expect(loginMock).toHaveBeenCalledWith('eve.holt@reqres.in', 'cityslicka');
  });

  it('displays error message on login failure', async () => {
    const loginMock = jest.fn().mockRejectedValueOnce(new Error('Invalid credentials'));
    const authValue = { token: null, initializing: false, login: loginMock, logout: jest.fn() };

    const { getByTestId, getByText } = render(
      <AuthContext.Provider value={authValue as any}>
        <LoginScreen />
      </AuthContext.Provider>
    );

    fireEvent.changeText(getByTestId('emailInput'), 'test@test.com');
    fireEvent.changeText(getByTestId('passwordInput'), 'wrongpass');
    fireEvent.press(getByTestId('loginButton'));

    await waitFor(() => {
      expect(getByText('Invalid credentials')).toBeTruthy();
    });
  });
});
