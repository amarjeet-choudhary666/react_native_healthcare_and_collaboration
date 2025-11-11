import { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthGuard } from '@/components/AuthGuard';
import { publicationService, Publication } from '@/services/publications';

function ResearcherPublicationsContent() {
  const router = useRouter();
  const [publications, setPublications] = useState<Publication[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPublications();
  }, []);

  const loadPublications = async () => {
    try {
      setLoading(true);
      // TODO: Implement get publications by researcher
      const pubsData = await publicationService.listPublications({ limit: 50 });
      setPublications(pubsData.publications || []);
    } catch (error) {
      console.error('Error loading publications:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadPublications();
    setRefreshing(false);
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
          <Text className="text-white text-xl font-bold">My Publications</Text>
          <TouchableOpacity onPress={() => {}}>
            <Text className="text-white text-base">+ Add</Text>
          </TouchableOpacity>
        </View>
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
              <Text className="text-gray-600">Loading publications...</Text>
            </View>
          ) : publications.length > 0 ? (
            <View className="gap-4">
              {publications.map((pub) => (
                <PublicationCard key={pub.id} publication={pub} />
              ))}
            </View>
          ) : (
            <View className="items-center py-12">
              <Text className="text-6xl mb-4">📚</Text>
              <Text className="text-gray-900 text-xl font-bold mb-2">No publications yet</Text>
              <Text className="text-gray-600 text-center mb-6">
                Share your research findings with the medical community
              </Text>
              <TouchableOpacity
                onPress={() => {}}
                className="bg-purple-600 rounded-xl py-3 px-6"
              >
                <Text className="text-white font-semibold">Add Your First Publication</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View className="bg-white border-t border-gray-200 flex-row">
        <NavButton icon="🏠" label="Home" onPress={() => router.push('/researcher/dashboard' as any)} />
        <NavButton icon="🔍" label="Search" onPress={() => router.push('/researcher/search' as any)} />
        <NavButton icon="⭐" label="Favorites" onPress={() => router.push('/researcher/favorites' as any)} />
        <NavButton icon="👤" label="Profile" onPress={() => router.push('/researcher/profile' as any)} />
      </View>
    </View>
  );
}

function PublicationCard({ publication }: any) {
  return (
    <TouchableOpacity className="bg-white rounded-2xl p-4 shadow-sm active:opacity-80">
      <Text className="text-gray-900 font-semibold text-base mb-2">
        {publication.title}
      </Text>

      <Text className="text-gray-600 text-sm mb-3">
        {publication.abstract || 'No abstract available'}
      </Text>

      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-2">
          <Text className="text-gray-500 text-sm">
            📖 {publication.journal || 'Journal not specified'}
          </Text>
          <Text className="text-gray-500 text-sm">
            📅 {publication.year}
          </Text>
        </View>
      </View>

      <View className="flex-row justify-between items-center mt-3 pt-3 border-t border-gray-100">
        <Text className="text-gray-500 text-xs">
          Citations: {publication.citations || 0}
        </Text>
        <TouchableOpacity className="bg-purple-600 rounded-lg px-4 py-2">
          <Text className="text-white text-sm font-semibold">View Details</Text>
        </TouchableOpacity>
      </View>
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

export default function ResearcherPublications() {
  return (
    <AuthGuard requiredRole="RESEARCHER">
      <ResearcherPublicationsContent />
    </AuthGuard>
  );
}