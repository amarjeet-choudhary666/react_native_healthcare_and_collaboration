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

function ResearcherProfileContent() {
  const router = useRouter();
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [institution, setInstitution] = useState('');
  const [location, setLocation] = useState('');
  const [publications, setPublications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const name = await AsyncStorage.getItem('userName');
      const email = await AsyncStorage.getItem('userEmail');
      const spec = await AsyncStorage.getItem('userSpecialty');
      const inst = await AsyncStorage.getItem('userInstitution');
      const loc = await AsyncStorage.getItem('userLocation');
      const userId = await AsyncStorage.getItem('userId');

      if (name) setUserName(name);
      if (email) setUserEmail(email);
      if (spec) setSpecialty(spec);
      if (inst) setInstitution(inst);
      if (loc) setLocation(loc);

      // Load researcher profile from API
      if (userId) {
        try {
          const profile = await profileService.getResearcherProfile(userId);
          if (profile.specialties && profile.specialties.length > 0) {
            setSpecialty(profile.specialties.join(', '));
          }
          if (profile.publications) setPublications(profile.publications);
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
      <View className="bg-purple-600 pt-12 pb-6 px-6">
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
            <View className="bg-purple-100 rounded-full w-20 h-20 items-center justify-center mb-4">
              <Text className="text-4xl">👨‍🔬</Text>
            </View>
            <Text className="text-gray-900 text-xl font-bold mb-1">{userName || 'Researcher'}</Text>
            <Text className="text-gray-600 text-base">{userEmail}</Text>
          </View>
        </View>

        {/* Research Information */}
        <View className="bg-white mx-6 mt-6 rounded-2xl p-6 shadow-sm">
          <Text className="text-gray-900 text-lg font-bold mb-4">Research Information</Text>

          <View className="space-y-4">
            <View>
              <Text className="text-gray-600 text-sm font-semibold mb-1">Specialty</Text>
              <Text className="text-gray-900 text-base">{specialty || 'Not specified'}</Text>
            </View>

            <View>
              <Text className="text-gray-600 text-sm font-semibold mb-1">Institution</Text>
              <Text className="text-gray-900 text-base">{institution || 'Not specified'}</Text>
            </View>

            <View>
              <Text className="text-gray-600 text-sm font-semibold mb-1">Location</Text>
              <Text className="text-gray-900 text-base">{location || 'Not specified'}</Text>
            </View>
          </View>
        </View>

        {/* Publications */}
        <View className="bg-white mx-6 mt-6 rounded-2xl p-6 shadow-sm">
          <Text className="text-gray-900 text-lg font-bold mb-4">Publications</Text>

          {publications.length > 0 ? (
            <View className="space-y-3">
              {publications.slice(0, 3).map((pub, index) => (
                <View key={index} className="border-l-4 border-purple-600 pl-4">
                  <Text className="text-gray-900 font-semibold text-sm mb-1">{pub.title}</Text>
                  <Text className="text-gray-600 text-xs">{pub.journal} • {pub.year}</Text>
                </View>
              ))}
              {publications.length > 3 && (
                <TouchableOpacity className="mt-3">
                  <Text className="text-purple-600 text-sm font-semibold">
                    View all {publications.length} publications →
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          ) : (
            <Text className="text-gray-500 text-center py-4">No publications yet</Text>
          )}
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
                <Text className="text-2xl mr-3">📊</Text>
                <Text className="text-gray-900 text-base">Research Analytics</Text>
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
        <NavButton icon="🏠" label="Home" onPress={() => router.push('/researcher/dashboard' as any)} />
        <NavButton icon="🔍" label="Search" onPress={() => router.push('/researcher/search' as any)} />
        <NavButton icon="⭐" label="Favorites" onPress={() => router.push('/researcher/favorites' as any)} />
        <NavButton icon="👤" label="Profile" active onPress={() => {}} />
      </View>
    </View>
  );
}

function NavButton({ icon, label, active, onPress }: any) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`flex-1 items-center py-3 ${active ? 'border-t-2 border-purple-600' : ''}`}
    >
      <Text className="text-2xl mb-1">{icon}</Text>
      <Text className={`text-xs ${active ? 'text-purple-600 font-semibold' : 'text-gray-600'}`}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export default function ResearcherProfile() {
  return (
    <AuthGuard requiredRole="RESEARCHER">
      <ResearcherProfileContent />
    </AuthGuard>
  );
}