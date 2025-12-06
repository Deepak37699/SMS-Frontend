import React, { createContext, useState, useEffect, useContext } from 'react';
import { getProfile, login as apiLogin, logout as apiLogout } from '../services/auth';
import { getItem } from '../services/storage';
import { useRouter, useSegments } from 'expo-router';

// Define context shape
interface AuthContextType {
  user: any;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  signIn: async () => {},
  signOut: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await getItem('access_token');
        if (token) {
          const userData = await getProfile();
          setUser(userData);
        }
      } catch (e) {
        console.log('Auth check failed', e);
      } finally {
        setIsLoading(false);
      }
    };
    checkAuth();
  }, []);

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = (segments[0] as string) === '(auth)' || segments[0] === 'landing' || segments[0] === 'login';

    if (!user && !inAuthGroup) {
      // Redirect to landing if not authenticated
      router.replace('/landing');
    } else if (user && inAuthGroup) {
      // Redirect to home if authenticated
      router.replace('/(tabs)');
    }
  }, [user, segments, isLoading]);

  const signIn = async (email: string, password: string) => {
      const data = await apiLogin(email, password);
      // After login, fetch profile to set user
      const userData = await getProfile();
      setUser(userData);
      router.replace('/(tabs)');
  };

  const signOut = async () => {
    await apiLogout();
    setUser(null);
    router.replace('/landing');
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
