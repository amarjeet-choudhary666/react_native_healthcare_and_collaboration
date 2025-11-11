import { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthGuard } from '@/components/AuthGuard';
import { profileService } from '@/services/profiles';

function PatientProfileContent() {
  const router = useRouter();
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [condition, setCondition] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const name = await AsyncStorage.getItem('userName');
      const email = await AsyncStorage.getItem('userEmail');
      const cond = await AsyncStorage.getItem('userCondition');
      const loc = await AsyncStorage.getItem('userLocation');
      const userId = await AsyncStorage.getItem('userId');

      if (name) setUserName(name);
      if (email) setUserEmail(email);
      if (cond) setCondition(cond);
      if (loc) setLocation(loc);

      // Load patient profile from API
      if (userId) {
        try {
          const profile = await profileService.getPatientProfile(userId);
          if (profile.conditions && profile.conditions.length > 0) {
            setCondition(profile.conditions.join(', '));
          }
        } catch (error) {
          console.log('Profile not found, using stored data');
        }
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          try {
            await AsyncStorage.clear();
            router.replace('/' as any);
          } catch (error) {
            console.error('Logout error:', error);
            router.replace('/' as any);
          }
        },
      },
    ]);
  };

  const handleEditProfile = () => {
    Alert.alert('Edit Profile', 'Profile editing coming soon!');
  };

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar style="light" />

      {/* Header */}
      <View className="bg-blue-600 pt-12 pb-6 px-6">
        <View className="flex-row justify-between items-center">
          <TouchableOpacity onPress={() => router.back()}>
            <Text className="text-white text-base">← Back</Text>
          </TouchableOpacity>
          <Text className="text-white text-xl font-bold">My Profile</Text>
          <TouchableOpacity onPress={handleEditProfile}>
            <Text className="text-white text-base">Edit</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1">
        {/* Profile Header */}
        <View className="bg-white mx-6 mt-6 rounded-2xl p-6 shadow-sm">
          <View className="items-center">
            <View className="bg-blue-100 rounded-full w-20 h-20 items-center justify-center mb-4">
              <Text className="text-4xl">👤</Text>
            </View>
            <Text className="text-gray-900 text-xl font-bold mb-1">{userName || 'Patient'}</Text>
            <Text className="text-gray-600 text-base">{userEmail}</Text>
          </View>
        </View>

        {/* Medical Information */}
        <View className="bg-white mx-6 mt-6 rounded-2xl p-6 shadow-sm">
          <Text className="text-gray-900 text-lg font-bold mb-4">Medical Information</Text>

          <View className="space-y-4">
            <View>
              <Text className="text-gray-600 text-sm font-semibold mb-1">Primary Condition</Text>
              <Text className="text-gray-900 text-base">{condition || 'Not specified'}</Text>
            </View>

            <View>
              <Text className="text-gray-600 text-sm font-semibold mb-1">Location</Text>
              <Text className="text-gray-900 text-base">{location || 'Not specified'}</Text>
            </View>
          </View>
        </View>

        {/* Account Settings */}
        <View className="bg-white mx-6 mt-6 rounded-2xl p-6 shadow-sm">
          <Text className="text-gray-900 text-lg font-bold mb-4">Account Settings</Text>

          <View className="space-y-3">
            <TouchableOpacity className="flex-row items-center justify-between py-3">
              <View className="flex-row items-center">
                <Text className="text-2xl mr-3">🔔</Text>
                <Text className="text-gray-900 text-base">Notifications</Text>
              </View>
              <Text className="text-gray-400">→</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center justify-between py-3">
              <View className="flex-row items-center">
                <Text className="text-2xl mr-3">🔒</Text>
                <Text className="text-gray-900 text-base">Privacy</Text>
              </View>
              <Text className="text-gray-400">→</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center justify-between py-3">
              <View className="flex-row items-center">
                <Text className="text-2xl mr-3">❓</Text>
                <Text className="text-gray-900 text-base">Help & Support</Text>
              </View>
              <Text className="text-gray-400">→</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Logout Button */}
        <View className="mx-6 mt-6 mb-8">
          <TouchableOpacity
            onPress={handleLogout}
            className="bg-red-500 rounded-2xl py-4 items-center active:opacity-80"
          >
            <Text className="text-white text-lg font-bold">Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View className="bg-white border-t border-gray-200 flex-row">
        <NavButton icon="🏠" label="Home" onPress={() => router.push('/patient/dashboard')} />
        <NavButton icon="🔍" label="Search" onPress={() => router.push('/patient/search')} />
        <NavButton icon="⭐" label="Favorites" onPress={() => router.push('/patient/favorites')} />
        <NavButton icon="👤" label="Profile" active onPress={() => {}} />
      </View>
    </View>
  );
}

function NavButton({ icon, label, active, onPress }: any) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`flex-1 items-center py-3 ${active ? 'border-t-2 border-blue-600' : ''}`}
    >
      <Text className="text-2xl mb-1">{icon}</Text>
      <Text className={`text-xs ${active ? 'text-blue-600 font-semibold' : 'text-gray-600'}`}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export default function PatientProfile() {
  return (
    <AuthGuard requiredRole="PATIENT">
      <PatientProfileContent />
    </AuthGuard>
  );
}
