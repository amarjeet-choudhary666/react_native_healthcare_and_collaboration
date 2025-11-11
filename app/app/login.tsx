import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { apiService } from '@/services/api';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    // Validation
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (!isLogin && !name) {
      Alert.alert('Error', 'Please enter your name');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    // Password validation
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);

    try {
      if (isLogin) {
        // Login
        const response = await apiService.login(email, password);
        
        // Redirect based on role
        const userRole = response.user.role;
        
        if (userRole === 'PATIENT') {
          router.replace('/patient/dashboard' as any);
        } else if (userRole === 'RESEARCHER') {
          router.replace('/researcher/dashboard' as any);
        } else {
          router.replace('/(tabs)');
        }
      } else {
        // Register
        await apiService.register({
          email,
          password,
          name,
          role: 'PATIENT',
        });
        
        // Clear form
        setName('');
        setPassword('');
        
        Alert.alert(
          'Success!', 
          'Account created successfully. Please sign in.',
          [
            {
              text: 'OK',
              onPress: () => setIsLogin(true),
            },
          ]
        );
      }
    } catch (error: any) {
      console.error('Auth error:', error);
      Alert.alert('Error', error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const testConnection = async () => {
    try {
      Alert.alert('Testing...', 'Checking backend connection...');
      const result = await apiService.healthCheck();
      Alert.alert('Success!', `Backend is running: ${result.message}`);
    } catch (error: any) {
      Alert.alert('Connection Failed', error.message || 'Cannot reach backend server.\n\nMake sure:\n1. Backend is running on port 3000\n2. Check your IP address in api.config.ts');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
    >
      <ScrollView
        contentContainerClassName="flex-1"
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 bg-gradient-to-br from-purple-600 to-blue-500 ">
          <StatusBar style="light" />
          
          {/* Back Button */}
          <TouchableOpacity
            onPress={() => router.push('/landing')}
            className="absolute top-12 left-6 z-10 bg-white/20 px-4 py-2 rounded-full"
          >
            <Text className="text-white text-sm font-semibold">← Back</Text>
          </TouchableOpacity>
          
          <View className="flex-1 justify-center items-center px-6 pt-20">
            <View className="bg-white/20 rounded-full p-6 mb-8">
              <Text className="text-6xl">🔐</Text>
            </View>
            
            <Text className="text-white text-4xl font-bold mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </Text>
            <Text className="text-white/90 text-base mb-4">
              {isLogin ? 'Sign in to continue' : 'Join CuraLink today'}
            </Text>
            
            {/* Test Connection Button */}
            <TouchableOpacity
              onPress={testConnection}
              className="bg-white/20 px-6 py-2 rounded-full mb-8"
            >
              <Text className="text-white text-sm font-semibold">
                Test Backend Connection
              </Text>
            </TouchableOpacity>
          </View>

          <View className="bg-white rounded-t-[40px] px-8 pt-10 pb-8 shadow-2xl">
            {/* Name Input (only for signup) */}
            {!isLogin && (
              <View className="mb-6">
                <Text className="text-gray-700 text-sm font-semibold mb-2 ml-1">
                  Full Name
                </Text>
                <View className="bg-gray-100 rounded-2xl px-5 py-4 border border-gray-200">
                  <TextInput
                    className="text-gray-800 text-base"
                    placeholder="Enter your full name"
                    placeholderTextColor="#9CA3AF"
                    value={name}
                    onChangeText={setName}
                    autoCapitalize="words"
                  />
                </View>
              </View>
            )}

            {/* Email Input */}
            <View className="mb-6">
              <Text className="text-gray-700 text-sm font-semibold mb-2 ml-1">
                Email
              </Text>
              <View className="bg-gray-100 rounded-2xl px-5 py-4 border border-gray-200">
                <TextInput
                  className="text-gray-800 text-base"
                  placeholder="Enter your email"
                  placeholderTextColor="#9CA3AF"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* Password Input */}
            <View className="mb-4">
              <Text className="text-gray-700 text-sm font-semibold mb-2 ml-1">
                Password
              </Text>
              <View className="bg-gray-100 rounded-2xl px-5 py-4 border border-gray-200">
                <TextInput
                  className="text-gray-800 text-base"
                  placeholder="Enter your password"
                  placeholderTextColor="#9CA3AF"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />
              </View>
            </View>

            {/* Forgot Password */}
            {isLogin && (
              <TouchableOpacity className="self-end mb-8">
                <Text className="text-purple-600 text-sm font-semibold">
                  Forgot Password?
                </Text>
              </TouchableOpacity>
            )}

            {/* Submit Button */}
            <TouchableOpacity
              onPress={handleSubmit}
              disabled={isLoading}
              className={`rounded-2xl py-4 mb-6 shadow-lg ${
                isLoading ? 'bg-gray-400 opacity-50' : 'bg-purple-600 active:opacity-80'
              }`}
            >
              <Text className="text-black text-center text-lg font-bold">
                {isLoading ? 'Loading...' : isLogin ? 'Sign In' : 'Sign Up'}
              </Text>
            </TouchableOpacity>

            {/* Info Box */}
            {!isLogin && (
              <View className="bg-green-50 rounded-xl p-4 mb-6">
                <Text className="text-green-800 text-xs font-semibold mb-2">
                  ✓ Create Your Account
                </Text>
                <Text className="text-green-600 text-xs">
                  Join CuraLink to discover clinical trials, connect with experts, and access the latest research
                </Text>
              </View>
            )}

            {/* Divider */}
            <View className="flex-row items-center mb-6">
              <View className="flex-1 h-[1px] bg-gray-300" />
              <Text className="text-gray-500 text-sm mx-4">OR</Text>
              <View className="flex-1 h-[1px] bg-gray-300" />
            </View>

            {/* Social Login Buttons */}
            <View className="flex-row gap-4 mb-8">
              <TouchableOpacity className="flex-1 bg-white border-2 border-gray-200 rounded-2xl py-3 items-center active:bg-gray-50">
                <Text className="text-2xl">🔍</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 bg-white border-2 border-gray-200 rounded-2xl py-3 items-center active:bg-gray-50">
                <Text className="text-2xl">📘</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 bg-white border-2 border-gray-200 rounded-2xl py-3 items-center active:bg-gray-50">
                <Text className="text-2xl">🍎</Text>
              </TouchableOpacity>
            </View>

            {/* Toggle Login/Signup */}
            <View className="flex-row justify-center">
              <Text className="text-gray-600 text-sm">
                {isLogin ? "Don't have an account? " : 'Already have an account? '}
              </Text>
              <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
                <Text className="text-purple-600 text-sm font-bold">
                  {isLogin ? 'Sign Up' : 'Sign In'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
