import { createContext, useEffect, useState } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('travelgo_token') || '');
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('travelgo_user')) || null;
    } catch (error) {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const saveSession = (authData) => {
    const { token: authToken, user: authUser } = authData;
    setToken(authToken);
    setUser(authUser);
    localStorage.setItem('travelgo_token', authToken);
    localStorage.setItem('travelgo_user', JSON.stringify(authUser));
  };

  const clearSession = () => {
    setToken('');
    setUser(null);
    localStorage.removeItem('travelgo_token');
    localStorage.removeItem('travelgo_user');
  };

  const login = async (email, password) => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      saveSession(data);
      return data;
    } catch (err) {
      setError(err.message || 'Login failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (fullName, email, password) => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE}/api/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ fullName, email, password }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Signup failed');
      }

      // Do not automatically log the user in after signup.
      return data;
    } catch (err) {
      setError(err.message || 'Signup failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadProfile = async () => {
      if (!token || user) return;
      try {
        const response = await fetch(`${API_BASE}/api/auth/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!response.ok) {
          clearSession();
          return;
        }
        const data = await response.json();
        setUser(data.user);
      } catch (error) {
        clearSession();
      }
    };

    loadProfile();
  }, [API_BASE, token, user]);

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: Boolean(token),
        loading,
        error,
        login,
        signup,
        logout: clearSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
