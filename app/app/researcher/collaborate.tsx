import { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  RefreshControl,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthGuard } from '@/components/AuthGuard';
import { profileService } from '@/services/profiles';
// import { meetingRequestService } from '@/services/meetingRequests';

function CollaborateContent() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('find');
  const [researchers, setResearchers] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (activeTab === 'find') {
      loadResearchers();
    }
  }, [activeTab]);

  const loadResearchers = async () => {
    try {
      setLoading(true);
      const data = await profileService.listResearchers({ limit: 50 });
      setResearchers(data.researchers || []);
    } catch (error) {
      console.error('Error loading researchers:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadResearchers();
    setRefreshing(false);
  };

  const filteredResearchers = researchers.filter(researcher =>
    researcher.user?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    researcher.specialties?.some((s: string) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
    researcher.user?.location?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sendCollaborationRequest = async (researcherId: string, researcherName: string) => {
    Alert.alert(
      'Send Collaboration Request',
      `Send a collaboration request to ${researcherName}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Send',
          onPress: async () => {
            try {
              const currentUserId = await AsyncStorage.getItem('userId');
              if (!currentUserId) {
                Alert.alert('Error', 'User not authenticated');
                return;
              }

              // TODO: Implement collaboration request service
              Alert.alert('Success', 'Collaboration request sent! (Feature coming soon)');
            } catch (error: any) {
              Alert.alert('Error', error.message || 'Failed to send request');
            }
          },
        },
      ]
    );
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
          <Text className="text-white text-xl font-bold">Collaborate</Text>
          <View className="w-8" />
        </View>
      </View>

      {/* Tabs */}
      <View className="bg-white flex-row border-b border-gray-200">
        <TabButton
          title="Find Researchers"
          active={activeTab === 'find'}
          onPress={() => setActiveTab('find')}
        />
        <TabButton
          title="My Requests"
          active={activeTab === 'requests'}
          onPress={() => setActiveTab('requests')}
        />
      </View>

      {activeTab === 'find' && (
        <>
          {/* Search Bar */}
          <View className="bg-white px-6 py-4 border-b border-gray-200">
            <TextInput
              className="bg-gray-100 rounded-xl px-4 py-3 text-base"
              placeholder="Search by name, specialty, or location..."
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          <ScrollView
            className="flex-1"
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
          >
            <View className="px-6 py-6">
              {loading ? (
                <View className="items-center py-12">
                  <Text className="text-gray-600">Loading researchers...</Text>
                </View>
              ) : filteredResearchers.length > 0 ? (
                <View className="gap-4">
                  {filteredResearchers.map((researcher) => (
                    <ResearcherCard
                      key={researcher.id}
                      researcher={researcher}
                      onCollaborate={() => sendCollaborationRequest(researcher.id, researcher.user?.name || 'Unknown')}
                    />
                  ))}
                </View>
              ) : (
                <View className="items-center py-12">
                  <Text className="text-6xl mb-4">🔬</Text>
                  <Text className="text-gray-900 text-xl font-bold mb-2">No researchers found</Text>
                  <Text className="text-gray-600 text-center">
                    Try adjusting your search criteria
                  </Text>
                </View>
              )}
            </View>
          </ScrollView>
        </>
      )}

      {activeTab === 'requests' && (
        <ScrollView className="flex-1">
          <View className="px-6 py-6">
            <View className="items-center py-12">
              <Text className="text-6xl mb-4">📨</Text>
              <Text className="text-gray-900 text-xl font-bold mb-2">Collaboration Requests</Text>
              <Text className="text-gray-600 text-center mb-6">
                View and manage your collaboration requests
              </Text>
              <TouchableOpacity className="bg-purple-600 rounded-xl py-3 px-6">
                <Text className="text-white font-semibold">Coming Soon</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      )}

      {/* Bottom Navigation */}
      <View className="bg-white border-t border-gray-200 flex-row">
        <NavButton icon="🏠" label="Home" onPress={() => router.push('/researcher/dashboard' as any)} />
        <NavButton icon="🔍" label="Search" onPress={() => router.push('/researcher/dashboard' as any)} />
        <NavButton icon="⭐" label="Favorites" onPress={() => router.push('/researcher/favorites' as any)} />
        <NavButton icon="👤" label="Profile" onPress={() => router.push('/researcher/dashboard' as any)} />
      </View>
    </View>
  );
}

function TabButton({ title, active, onPress }: any) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`flex-1 py-4 items-center ${active ? 'border-b-2 border-purple-600' : ''}`}
    >
      <Text className={`text-sm font-semibold ${active ? 'text-purple-600' : 'text-gray-600'}`}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

function ResearcherCard({ researcher, onCollaborate }: any) {
  return (
    <View className="bg-white rounded-2xl p-4 shadow-sm">
      <View className="flex-row items-start justify-between mb-3">
        <View className="flex-row items-center flex-1">
          <View className="bg-purple-100 rounded-full w-12 h-12 items-center justify-center mr-3">
            <Text className="text-2xl">👨‍🔬</Text>
          </View>
          <View className="flex-1">
            <Text className="text-gray-900 font-semibold text-base mb-1">
              {researcher.user?.name || 'Unknown Researcher'}
            </Text>
            <Text className="text-purple-600 text-sm">
              {researcher.specialties?.[0] || 'Researcher'}
            </Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={onCollaborate}
          className="bg-purple-600 rounded-full px-4 py-2"
        >
          <Text className="text-white text-sm font-semibold">Collaborate</Text>
        </TouchableOpacity>
      </View>

      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center">
          <Text className="text-gray-600 text-sm">🏥 {researcher.user?.location || 'Not specified'}</Text>
        </View>
        <View className="flex-row items-center">
          <Text className="text-gray-500 text-xs">📄 {researcher.publications?.length || 0} publications</Text>
        </View>
      </View>

      {researcher.specialties && researcher.specialties.length > 1 && (
        <View className="flex-row flex-wrap gap-1 mt-2">
          {researcher.specialties.slice(1, 3).map((specialty: string, index: number) => (
            <View key={index} className="bg-purple-50 rounded-full px-2 py-1">
              <Text className="text-purple-700 text-xs">{specialty}</Text>
            </View>
          ))}
        </View>
      )}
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

export default function Collaborate() {
  return (
    <AuthGuard requiredRole="RESEARCHER">
      <CollaborateContent />
    </AuthGuard>
  );
}