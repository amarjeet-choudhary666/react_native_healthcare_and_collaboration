import { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthGuard } from '@/components/AuthGuard';
import { apiService } from '@/services/api';

function ResearcherDashboardContent() {
  const router = useRouter();
  const [userName, setUserName] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    const name = await AsyncStorage.getItem('userName');
    if (name) setUserName(name);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadUserData();
    setRefreshing(false);
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          try {
            await apiService.logout();
            router.replace('/' as any);
          } catch (error) {
            console.error('Logout error:', error);
            router.replace('/' as any);
          }
        },
      },
    ]);
  };

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar style="light" />
      
      {/* Header */}
      <View className="bg-purple-600 pt-12 pb-6 px-6">
        <View className="flex-row justify-between items-center mb-4">
          <View>
            <Text className="text-purple-100 text-sm">Welcome back,</Text>
            <Text className="text-white text-2xl font-bold">{userName || 'Researcher'}</Text>
          </View>
          <TouchableOpacity
            onPress={handleLogout}
            className="bg-white/20 rounded-full p-3"
          >
            <Text className="text-2xl">🚪</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Quick Actions */}
        <View className="px-6 py-6">
          <Text className="text-gray-900 text-xl font-bold mb-4">Quick Actions</Text>
          <View className="flex-row flex-wrap gap-3">
            <QuickActionCard
              icon="➕"
              title="Add Trial"
              onPress={() => router.push('/researcher/add-trial' as any)}
            />
            <QuickActionCard
              icon="🤝"
              title="Collaborate"
              onPress={() => router.push('/researcher/collaborate' as any)}
            />
            <QuickActionCard
              icon="🔬"
              title="My Trials"
              onPress={() => router.push('/researcher/trials' as any)}
            />
            <QuickActionCard
              icon="📚"
              title="Publications"
              onPress={() => router.push('/researcher/publications' as any)}
            />
            <QuickActionCard
              icon="💬"
              title="Forums"
              onPress={() => router.push('/researcher/forums' as any)}
            />
            <QuickActionCard
              icon="⭐"
              title="Favorites"
              onPress={() => router.push('/researcher/favorites' as any)}
            />
            <QuickActionCard
              icon="⭐"
              title="Favorites"
              onPress={() => router.push('/researcher/favorites' as any)}
            />
          </View>
        </View>

        {/* Active Trials */}
        <View className="px-6 pb-6">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-gray-900 text-xl font-bold">Active Trials</Text>
            <TouchableOpacity onPress={() => router.push('/researcher/dashboard' as any)}>
              <Text className="text-purple-600 font-semibold">Manage Trials →</Text>
            </TouchableOpacity>
          </View>
          
          <View className="bg-white rounded-2xl p-4 shadow-sm">
            <Text className="text-gray-600 text-center py-8">
              No active trials yet
            </Text>
          </View>
        </View>

        {/* Recent Publications */}
        <View className="px-6 pb-8">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-gray-900 text-xl font-bold">Recent Publications</Text>
            <TouchableOpacity onPress={() => router.push('/researcher/dashboard' as any)}>
              <Text className="text-purple-600 font-semibold">View All →</Text>
            </TouchableOpacity>
          </View>

          <View className="bg-white rounded-2xl p-4 shadow-sm">
            <Text className="text-gray-600 text-center py-8">
              No publications yet
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View className="bg-white border-t border-gray-200 flex-row">
        <NavButton icon="🏠" label="Home" active onPress={() => {}} />
        <NavButton icon="🔍" label="Search" onPress={() => router.push('/researcher/search' as any)} />
        <NavButton icon="⭐" label="Favorites" onPress={() => router.push('/researcher/favorites' as any)} />
        <NavButton icon="👤" label="Profile" onPress={() => router.push('/researcher/profile' as any)} />
      </View>
    </View>
  );
}

function QuickActionCard({ icon, title, onPress }: any) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white rounded-2xl p-4 flex-1 min-w-[45%] shadow-sm active:opacity-80"
    >
      <Text className="text-4xl mb-2">{icon}</Text>
      <Text className="text-gray-900 font-semibold text-sm">{title}</Text>
    </TouchableOpacity>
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

export default function ResearcherDashboard() {
  return (
    <AuthGuard requiredRole="RESEARCHER">
      <ResearcherDashboardContent />
    </AuthGuard>
  );
}
