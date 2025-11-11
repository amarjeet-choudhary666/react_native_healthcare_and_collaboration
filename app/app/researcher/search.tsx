import { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthGuard } from '@/components/AuthGuard';
import { trialService, ClinicalTrial } from '@/services/trials';
import { profileService } from '@/services/profiles';
import { publicationService, Publication } from '@/services/publications';

function ResearcherSearchContent() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('trials');
  const [searchQuery, setSearchQuery] = useState('');
  const [trials, setTrials] = useState<ClinicalTrial[]>([]);
  const [researchers, setResearchers] = useState<any[]>([]);
  const [publications, setPublications] = useState<Publication[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadSearchResults();
  }, [activeTab]);

  const loadSearchResults = async () => {
    try {
      setLoading(true);

      if (activeTab === 'trials') {
        const trialsData = await trialService.listTrials({ limit: 20 });
        setTrials(trialsData.trials || []);
      } else if (activeTab === 'researchers') {
        const researchersData = await profileService.listResearchers({ limit: 20 });
        setResearchers(researchersData.researchers || []);
      } else if (activeTab === 'publications') {
        const pubsData = await publicationService.listPublications({ limit: 20 });
        setPublications(pubsData.publications || []);
      }
    } catch (error) {
      console.error('Error loading search results:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadSearchResults();
    setRefreshing(false);
  };

  const filteredTrials = trials.filter(trial =>
    trial.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredResearchers = researchers.filter(researcher =>
    researcher.user?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    researcher.specialties?.some((s: string) => s.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredPublications = publications.filter(pub =>
    pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pub.abstract?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar style="light" />

      {/* Header */}
      <View className="bg-purple-600 pt-12 pb-6 px-6">
        <View className="flex-row justify-between items-center">
          <TouchableOpacity onPress={() => router.back()}>
            <Text className="text-white text-base">← Back</Text>
          </TouchableOpacity>
          <Text className="text-white text-xl font-bold">Search</Text>
          <View className="w-8" />
        </View>
      </View>

      {/* Tabs */}
      <View className="bg-white flex-row border-b border-gray-200">
        <TabButton
          title="Trials"
          active={activeTab === 'trials'}
          onPress={() => setActiveTab('trials')}
        />
        <TabButton
          title="Researchers"
          active={activeTab === 'researchers'}
          onPress={() => setActiveTab('researchers')}
        />
        <TabButton
          title="Publications"
          active={activeTab === 'publications'}
          onPress={() => setActiveTab('publications')}
        />
      </View>

      {/* Search Bar */}
      <View className="bg-white px-6 py-4 border-b border-gray-200">
        <TextInput
          className="bg-gray-100 rounded-xl px-4 py-3 text-base"
          placeholder="Search trials, researchers, publications..."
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
              <Text className="text-gray-600">Loading...</Text>
            </View>
          ) : activeTab === 'trials' ? (
            <View className="gap-4">
              {filteredTrials.length > 0 ? (
                filteredTrials.map((trial) => (
                  <TrialCard key={trial.id} trial={trial} />
                ))
              ) : (
                <View className="items-center py-12">
                  <Text className="text-gray-600 text-center">No trials found</Text>
                </View>
              )}
            </View>
          ) : activeTab === 'researchers' ? (
            <View className="gap-4">
              {filteredResearchers.length > 0 ? (
                filteredResearchers.map((researcher) => (
                  <ResearcherCard key={researcher.id} researcher={researcher} />
                ))
              ) : (
                <View className="items-center py-12">
                  <Text className="text-gray-600 text-center">No researchers found</Text>
                </View>
              )}
            </View>
          ) : (
            <View className="gap-4">
              {filteredPublications.length > 0 ? (
                filteredPublications.map((pub) => (
                  <PublicationCard key={pub.id} publication={pub} />
                ))
              ) : (
                <View className="items-center py-12">
                  <Text className="text-gray-600 text-center">No publications found</Text>
                </View>
              )}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View className="bg-white border-t border-gray-200 flex-row">
        <NavButton icon="🏠" label="Home" onPress={() => router.push('/researcher/dashboard' as any)} />
        <NavButton icon="🔍" label="Search" active onPress={() => {}} />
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

function TrialCard({ trial }: any) {
  return (
    <TouchableOpacity className="bg-white rounded-2xl p-4 shadow-sm active:opacity-80">
      <View className="flex-row justify-between items-start mb-2">
        <Text className="text-gray-900 font-semibold text-base flex-1 mr-2">
          {trial.title}
        </Text>
        <View className="bg-green-100 rounded-full px-3 py-1">
          <Text className="text-green-700 text-xs font-semibold">{trial.status}</Text>
        </View>
      </View>
      <Text className="text-gray-600 text-sm mb-2">📍 {trial.locations?.join(', ') || 'Multiple Locations'}</Text>
      <View className="flex-row items-center">
        <View className="bg-blue-100 rounded-full px-3 py-1">
          <Text className="text-blue-700 text-xs font-semibold">{trial.phase}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

function ResearcherCard({ researcher }: any) {
  return (
    <TouchableOpacity className="bg-white rounded-2xl p-4 shadow-sm active:opacity-80">
      <View className="flex-row items-center mb-2">
        <View className="bg-purple-100 rounded-full w-12 h-12 items-center justify-center mr-3">
          <Text className="text-2xl">👨‍🔬</Text>
        </View>
        <View className="flex-1">
          <Text className="text-gray-900 font-semibold text-base">{researcher.user?.name || 'Unknown'}</Text>
          <Text className="text-purple-600 text-sm">{researcher.specialties?.[0] || 'Researcher'}</Text>
        </View>
      </View>
      <Text className="text-gray-600 text-sm">🏥 {researcher.user?.location || 'Not specified'}</Text>
      <Text className="text-gray-500 text-xs mt-1">📄 {researcher.publications?.length || 0} publications</Text>
    </TouchableOpacity>
  );
}

function PublicationCard({ publication }: any) {
  return (
    <TouchableOpacity className="bg-white rounded-2xl p-4 shadow-sm active:opacity-80">
      <Text className="text-gray-900 font-semibold text-base mb-2">{publication.title}</Text>
      <Text className="text-gray-600 text-sm">{publication.journal || 'Unknown Journal'} • {publication.year}</Text>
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

export default function ResearcherSearch() {
  return (
    <AuthGuard requiredRole="RESEARCHER">
      <ResearcherSearchContent />
    </AuthGuard>
  );
}