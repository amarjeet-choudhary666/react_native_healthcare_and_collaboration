import { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthGuardProps {
  children: React.ReactNode;
  requiredRole?: 'PATIENT' | 'RESEARCHER' | 'ADMIN';
}

export function AuthGuard({ children, requiredRole }: AuthGuardProps) {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const accessToken = await AsyncStorage.getItem('accessToken');
      const tokenTimestamp = await AsyncStorage.getItem('tokenTimestamp');

      if (!accessToken) {
        // Not logged in, redirect to landing
        router.replace('/landing' as any);
        return;
      }

      // Check token expiration (1 hour)
      if (tokenTimestamp) {
        const now = Date.now();
        const tokenTime = parseInt(tokenTimestamp);
        const TOKEN_EXPIRY_TIME = 60 * 60 * 1000; // 1 hour

        if (now - tokenTime > TOKEN_EXPIRY_TIME) {
          // Token expired, clear storage and redirect
          await AsyncStorage.multiRemove([
            'accessToken',
            'refreshToken',
            'userId',
            'userName',
            'userRole',
            'tokenTimestamp',
          ]);

          alert('Your session has expired. Please log in again.');
          router.replace('/landing' as any);
          return;
        }
      }

      // Check role if required
      if (requiredRole) {
        const userRole = await AsyncStorage.getItem('userRole');
        if (userRole !== requiredRole) {
          // Wrong role, redirect to appropriate dashboard
          if (userRole === 'PATIENT') {
            router.replace('/patient/dashboard' as any);
          } else if (userRole === 'RESEARCHER') {
            router.replace('/researcher/dashboard' as any);
          } else {
            router.replace('/landing' as any);
          }
          return;
        }
      }

      setIsAuthorized(true);
    } catch (error) {
      console.error('Auth check error:', error);
      router.replace('/landing' as any);
    } finally {
      setIsChecking(false);
    }
  };

  if (isChecking) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  if (!isAuthorized) {
    return null;
  }

  return <>{children}</>;
}
