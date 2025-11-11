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

function ResearcherForumsContent() {
  const router = useRouter();
  const [forums, setForums] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadForums();
  }, []);

  const loadForums = async () => {
    try {
      setLoading(true);
      // TODO: Implement forums API
      // Mock data for now
      setForums([
        {
          id: 1,
          title: 'Clinical Trial Recruitment Strategies',
          description: 'Discuss effective ways to recruit participants for clinical trials',
          posts: 45,
          lastActivity: '2 hours ago',
          category: 'Trial Management'
        },
        {
          id: 2,
          title: 'Latest Advances in Oncology Research',
          description: 'Share and discuss recent breakthroughs in cancer research',
          posts: 78,
          lastActivity: '5 hours ago',
          category: 'Research Updates'
        },
        {
          id: 3,
          title: 'Collaborative Research Opportunities',
          description: 'Find potential collaborators for your research projects',
          posts: 23,
          lastActivity: '1 day ago',
          category: 'Collaboration'
        }
      ]);
    } catch (error) {
      console.error('Error loading forums:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadForums();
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
          <Text className="text-white text-xl font-bold">Research Forums</Text>
          <TouchableOpacity onPress={() => {}}>
            <Text className="text-white text-base">+ New</Text>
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
              <Text className="text-gray-600">Loading forums...</Text>
            </View>
          ) : forums.length > 0 ? (
            <View className="gap-4">
              {forums.map((forum) => (
                <ForumCard key={forum.id} forum={forum} />
              ))}
            </View>
          ) : (
            <View className="items-center py-12">
              <Text className="text-6xl mb-4">💬</Text>
              <Text className="text-gray-900 text-xl font-bold mb-2">No forums yet</Text>
              <Text className="text-gray-600 text-center mb-6">
                Be the first to start a discussion in the research community
              </Text>
              <TouchableOpacity
                onPress={() => {}}
                className="bg-purple-600 rounded-xl py-3 px-6"
              >
                <Text className="text-white font-semibold">Start a Discussion</Text>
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

function ForumCard({ forum }: any) {
  return (
    <TouchableOpacity className="bg-white rounded-2xl p-4 shadow-sm active:opacity-80">
      <View className="flex-row justify-between items-start mb-3">
        <View className="flex-1">
          <Text className="text-gray-900 font-semibold text-base mb-2">
            {forum.title}
          </Text>
          <Text className="text-gray-600 text-sm mb-2">
            {forum.description}
          </Text>
        </View>
        <View className="bg-purple-100 rounded-full px-3 py-1">
          <Text className="text-purple-700 text-xs font-semibold">{forum.category}</Text>
        </View>
      </View>

      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-4">
          <Text className="text-gray-500 text-sm">
            💬 {forum.posts} posts
          </Text>
          <Text className="text-gray-500 text-sm">
            🕒 {forum.lastActivity}
          </Text>
        </View>
      </View>

      <View className="flex-row justify-end mt-3 pt-3 border-t border-gray-100">
        <TouchableOpacity className="bg-purple-600 rounded-lg px-4 py-2">
          <Text className="text-white text-sm font-semibold">Join Discussion</Text>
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

export default function ResearcherForums() {
  return (
    <AuthGuard requiredRole="RESEARCHER">
      <ResearcherForumsContent />
    </AuthGuard>
  );
}