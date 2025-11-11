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
import { trialService, ClinicalTrial } from '@/services/trials';

function ResearcherTrialsContent() {
  const router = useRouter();
  const [trials, setTrials] = useState<ClinicalTrial[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTrials();
  }, []);

  const loadTrials = async () => {
    try {
      setLoading(true);
      // TODO: Implement get trials by researcher
      const trialsData = await trialService.listTrials({ limit: 50 });
      setTrials(trialsData.trials || []);
    } catch (error) {
      console.error('Error loading trials:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTrials();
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
          <Text className="text-white text-xl font-bold">My Clinical Trials</Text>
          <TouchableOpacity onPress={() => router.push('/researcher/add-trial' as any)}>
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
              <Text className="text-gray-600">Loading trials...</Text>
            </View>
          ) : trials.length > 0 ? (
            <View className="gap-4">
              {trials.map((trial) => (
                <TrialCard key={trial.id} trial={trial} />
              ))}
            </View>
          ) : (
            <View className="items-center py-12">
              <Text className="text-6xl mb-4">🔬</Text>
              <Text className="text-gray-900 text-xl font-bold mb-2">No trials yet</Text>
              <Text className="text-gray-600 text-center mb-6">
                Start your first clinical trial to help advance medical research
              </Text>
              <TouchableOpacity
                onPress={() => router.push('/researcher/add-trial' as any)}
                className="bg-purple-600 rounded-xl py-3 px-6"
              >
                <Text className="text-white font-semibold">Create Your First Trial</Text>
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

function TrialCard({ trial }: any) {
  return (
    <TouchableOpacity className="bg-white rounded-2xl p-4 shadow-sm active:opacity-80">
      <View className="flex-row justify-between items-start mb-3">
        <View className="flex-1">
          <Text className="text-gray-900 font-semibold text-base mb-2">
            {trial.title}
          </Text>
          <Text className="text-gray-600 text-sm mb-2">
            {trial.description}
          </Text>
        </View>
        <View className="bg-green-100 rounded-full px-3 py-1">
          <Text className="text-green-700 text-xs font-semibold">{trial.status}</Text>
        </View>
      </View>

      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-2">
          <View className="bg-blue-100 rounded-full px-3 py-1">
            <Text className="text-blue-700 text-xs font-semibold">{trial.phase}</Text>
          </View>
          <Text className="text-gray-500 text-xs">
            📍 {trial.locations?.join(', ') || 'Multiple Locations'}
          </Text>
        </View>
      </View>

      <View className="flex-row justify-between items-center mt-3 pt-3 border-t border-gray-100">
        <Text className="text-gray-500 text-xs">
          Created {new Date(trial.createdAt).toLocaleDateString()}
        </Text>
        <TouchableOpacity className="bg-purple-600 rounded-lg px-4 py-2">
          <Text className="text-white text-sm font-semibold">Manage</Text>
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

export default function ResearcherTrials() {
  return (
    <AuthGuard requiredRole="RESEARCHER">
      <ResearcherTrialsContent />
    </AuthGuard>
  );
}