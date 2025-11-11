import { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthGuard } from '@/components/AuthGuard';
import { apiService } from '@/services/api';
import { profileService } from '@/services/profiles';
import { trialService, ClinicalTrial } from '@/services/trials';
import { publicationService, Publication } from '@/services/publications';

function PatientDashboardContent() {
  const router = useRouter();
  const [userName, setUserName] = useState('');
  const [condition, setCondition] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [trials, setTrials] = useState<ClinicalTrial[]>([]);
  const [publications, setPublications] = useState<Publication[]>([]);
  const [researchers, setResearchers] = useState<any[]>([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Load user data
      const name = await AsyncStorage.getItem('userName');
      const userId = await AsyncStorage.getItem('userId');
      const cond = await AsyncStorage.getItem('userCondition');
      
      if (name) setUserName(name);
      if (cond) setCondition(cond);

      // Load patient profile
      if (userId) {
        try {
          const profile = await profileService.getPatientProfile(userId);
          if (profile.conditions && profile.conditions.length > 0) {
            setCondition(profile.conditions.join(', '));
          }
        } catch (error) {
          console.log('Profile not found, will create on update');
        }
      }

      // Load clinical trials
      try {
        const trialsData = await trialService.listTrials({ limit: 5 });
        setTrials(trialsData.trials || []);
      } catch (error) {
        console.error('Error loading trials:', error);
      }

      // Load publications
      try {
        const pubsData = await publicationService.listPublications({ limit: 3 });
        setPublications(pubsData.publications || []);
      } catch (error) {
        console.error('Error loading publications:', error);
      }

      // Load researchers
      try {
        const researchersData = await profileService.listResearchers({ limit: 5 });
        setResearchers(researchersData.researchers || []);
      } catch (error) {
        console.error('Error loading researchers:', error);
      }
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadDashboardData();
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
      <View className="bg-blue-600 pt-12 pb-6 px-6">
        <View className="flex-row justify-between items-center mb-4">
          <View>
            <Text className="text-blue-100 text-sm">Welcome back,</Text>
            <Text className="text-white text-2xl font-bold">{userName || 'Patient'}</Text>
          </View>
          <TouchableOpacity
            onPress={handleLogout}
            className="bg-white/20 rounded-full p-3"
          >
            <Text className="text-2xl">🚪</Text>
          </TouchableOpacity>
        </View>
        
        {condition && (
          <View className="bg-white/20 rounded-xl p-3">
            <Text className="text-white text-sm">
              Tracking: <Text className="font-semibold">{condition}</Text>
            </Text>
          </View>
        )}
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
              icon="🔬"
              title="Clinical Trials"
              onPress={() => router.push('/patient/trials')}
            />
            <QuickActionCard
              icon="👨‍⚕️"
              title="Health Experts"
              onPress={() => router.push('/patient/experts')}
            />
            <QuickActionCard
              icon="📚"
              title="Publications"
              onPress={() => router.push('/patient/publications')}
            />
            <QuickActionCard
              icon="💬"
              title="Forums"
              onPress={() => router.push('/patient/forums')}
            />
            <QuickActionCard
              icon="⭐"
              title="Favorites"
              onPress={() => router.push('/patient/favorites')}
            />
          </View>
        </View>

        {/* Recommended Trials */}
        <View className="px-6 pb-6">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-gray-900 text-xl font-bold">Recommended Trials</Text>
            <TouchableOpacity onPress={() => router.push('/patient/trials' as any)}>
              <Text className="text-blue-600 font-semibold">See All →</Text>
            </TouchableOpacity>
          </View>
          
          {loading ? (
            <ActivityIndicator size="large" color="#2563EB" />
          ) : trials.length > 0 ? (
            trials.slice(0, 2).map((trial) => (
              <TrialCard
                key={trial.id}
                title={trial.title}
                location={trial.locations.join(', ') || 'Multiple Locations'}
                status={trial.status}
                phase={trial.phase}
              />
            ))
          ) : (
            <View className="bg-white rounded-2xl p-6 shadow-sm">
              <Text className="text-gray-500 text-center">No trials available yet</Text>
            </View>
          )}
        </View>

        {/* Health Experts */}
        <View className="px-6 pb-6">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-gray-900 text-xl font-bold">Health Experts</Text>
            <TouchableOpacity onPress={() => router.push('/patient/experts' as any)}>
              <Text className="text-blue-600 font-semibold">See All →</Text>
            </TouchableOpacity>
          </View>
          
          {loading ? (
            <ActivityIndicator size="large" color="#2563EB" />
          ) : researchers.length > 0 ? (
            researchers.slice(0, 2).map((researcher) => (
              <ExpertCard
                key={researcher.id}
                name={researcher.user?.name || 'Unknown'}
                specialty={researcher.specialties?.[0] || 'Researcher'}
                institution={researcher.user?.location || 'Not specified'}
                publications={researcher.publications?.length || 0}
              />
            ))
          ) : (
            <View className="bg-white rounded-2xl p-6 shadow-sm">
              <Text className="text-gray-500 text-center">No experts available yet</Text>
            </View>
          )}
        </View>

        {/* Recent Publications */}
        <View className="px-6 pb-8">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-gray-900 text-xl font-bold">Recent Publications</Text>
            <TouchableOpacity onPress={() => router.push('/patient/publications' as any)}>
              <Text className="text-blue-600 font-semibold">See All →</Text>
            </TouchableOpacity>
          </View>
          
          {loading ? (
            <ActivityIndicator size="large" color="#2563EB" />
          ) : publications.length > 0 ? (
            publications.slice(0, 1).map((pub) => (
              <PublicationCard
                key={pub.id}
                title={pub.title}
                journal={pub.journal || 'Unknown Journal'}
                date={String(pub.year)}
              />
            ))
          ) : (
            <View className="bg-white rounded-2xl p-6 shadow-sm">
              <Text className="text-gray-500 text-center">No publications available yet</Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View className="bg-white border-t border-gray-200 flex-row">
        <NavButton icon="🏠" label="Home" active onPress={() => {}} />
        <NavButton icon="🔍" label="Search" onPress={() => router.push('/patient/search')} />
        <NavButton icon="⭐" label="Favorites" onPress={() => router.push('/patient/favorites')} />
        <NavButton icon="👤" label="Profile" onPress={() => router.push('/patient/profile')} />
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

function TrialCard({ title, location, status, phase }: any) {
  return (
    <TouchableOpacity className="bg-white rounded-2xl p-4 mb-3 shadow-sm active:opacity-80">
      <View className="flex-row justify-between items-start mb-2">
        <Text className="text-gray-900 font-semibold text-base flex-1 mr-2">
          {title}
        </Text>
        <View className="bg-green-100 rounded-full px-3 py-1">
          <Text className="text-green-700 text-xs font-semibold">{status}</Text>
        </View>
      </View>
      <Text className="text-gray-600 text-sm mb-2">📍 {location}</Text>
      <View className="flex-row items-center">
        <View className="bg-blue-100 rounded-full px-3 py-1">
          <Text className="text-blue-700 text-xs font-semibold">{phase}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

function ExpertCard({ name, specialty, institution, publications }: any) {
  return (
    <TouchableOpacity className="bg-white rounded-2xl p-4 mb-3 shadow-sm active:opacity-80">
      <View className="flex-row items-center mb-2">
        <View className="bg-blue-100 rounded-full w-12 h-12 items-center justify-center mr-3">
          <Text className="text-2xl">👨‍⚕️</Text>
        </View>
        <View className="flex-1">
          <Text className="text-gray-900 font-semibold text-base">{name}</Text>
          <Text className="text-gray-600 text-sm">{specialty}</Text>
        </View>
      </View>
      <Text className="text-gray-600 text-sm">🏥 {institution}</Text>
      <Text className="text-gray-500 text-xs mt-1">📄 {publications} publications</Text>
    </TouchableOpacity>
  );
}

function PublicationCard({ title, journal, date }: any) {
  return (
    <TouchableOpacity className="bg-white rounded-2xl p-4 shadow-sm active:opacity-80">
      <Text className="text-gray-900 font-semibold text-base mb-2">{title}</Text>
      <Text className="text-gray-600 text-sm">{journal} • {date}</Text>
    </TouchableOpacity>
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

export default function PatientDashboard() {
  return (
    <AuthGuard requiredRole="PATIENT">
      <PatientDashboardContent />
    </AuthGuard>
  );
}
