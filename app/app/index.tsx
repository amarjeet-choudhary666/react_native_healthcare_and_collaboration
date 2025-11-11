import { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';

export default function WelcomeScreen() {
  const router = useRouter();
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(0.5));

  useEffect(() => {
    // Animate entrance
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();

    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const accessToken = await AsyncStorage.getItem('accessToken');
      
      setTimeout(async () => {
        if (accessToken) {
          // Check user role and redirect accordingly
          const userRole = await AsyncStorage.getItem('userRole');
          console.log('User role:', userRole);
          
          if (userRole === 'PATIENT') {
            router.replace('/patient/dashboard' as any);
          } else if (userRole === 'RESEARCHER') {
            router.replace('/researcher/dashboard' as any);
          } else {
            router.replace('/landing' as any);
          }
        } else {
          // User is not logged in, go to landing
          router.replace('/landing' as any);
        }
      }, 1500);
    } catch (error) {
      console.error('Error checking auth status:', error);
      router.replace('/landing' as any);
    }
  };

  return (
    <View className="flex-1 bg-gradient-to-br from-purple-600 via-purple-700 to-blue-600">
      <StatusBar style="light" />
      
      {/* Decorative circles */}
      <View className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full" />
      <View className="absolute bottom-40 right-10 w-40 h-40 bg-white/10 rounded-full" />
      <View className="absolute top-1/3 right-20 w-20 h-20 bg-white/10 rounded-full" />
      
      <View className="flex-1 justify-center items-center px-8">
        <Animated.View 
          style={{ 
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }]
          }}
          className="items-center"
        >
          {/* Logo/Icon */}
          <View className="bg-white/20 rounded-full p-8 mb-8 shadow-2xl">
            <Text className="text-8xl">🚀</Text>
          </View>
          
          {/* App Name */}
          <Text className="text-black text-5xl font-bold mb-3 text-center">
            CuraLink
          </Text>
          
          {/* Tagline */}
          <Text className="text-black text-xl font-semibold mb-2 text-center">
            Connecting Patients & Researchers
          </Text>
          
          <Text className="text-black text-base mb-16 text-center">
            Loading your experience...
          </Text>
          
          {/* Loading Indicator */}
          <View className="flex-row items-center gap-3">
            <ActivityIndicator size="large" color="#ffffff" />
            <View className="flex-row gap-2">
              <View className="w-2 h-2 bg-white/60 rounded-full animate-pulse" />
              <View className="w-2 h-2 bg-white/60 rounded-full animate-pulse" />
              <View className="w-2 h-2 bg-white/60 rounded-full animate-pulse" />
            </View>
          </View>
        </Animated.View>
      </View>
      
      {/* Footer */}
      <View className="pb-10 items-center">
        <Text className="text-black text-sm">
          Powered by React Native
        </Text>
      </View>
    </View>
  );
}
