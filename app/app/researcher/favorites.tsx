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
import { favoriteService } from '@/services/favorites';

function ResearcherFavoritesContent() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      setLoading(true);
      const userId = await AsyncStorage.getItem('userId');
      if (userId) {
        const favs = await favoriteService.getUserFavorites(userId);
        setFavorites(favs || []);
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadFavorites();
    setRefreshing(false);
  };

  const removeFavorite = async (favoriteId: string) => {
    Alert.alert('Remove Favorite', 'Are you sure you want to remove this from favorites?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: async () => {
          try {
            await favoriteService.removeFavorite(favoriteId);
            await loadFavorites();
          } catch (error) {
            Alert.alert('Error', 'Failed to remove favorite');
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
        <View className="flex-row justify-between items-center">
          <TouchableOpacity onPress={() => router.back()}>
            <Text className="text-white text-base">← Back</Text>
          </TouchableOpacity>
          <Text className="text-white text-xl font-bold">My Favorites</Text>
          <View className="w-8" />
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
              <Text className="text-gray-600">Loading favorites...</Text>
            </View>
          ) : favorites.length > 0 ? (
            <View className="gap-4">
              {favorites.map((favorite) => (
                <FavoriteCard
                  key={favorite.id}
                  favorite={favorite}
                  onRemove={() => removeFavorite(favorite.id)}
                />
              ))}
            </View>
          ) : (
            <View className="items-center py-12">
              <Text className="text-6xl mb-4">⭐</Text>
              <Text className="text-gray-900 text-xl font-bold mb-2">No favorites yet</Text>
              <Text className="text-gray-600 text-center mb-6">
                Start exploring collaborators, publications, and trials to add favorites
              </Text>
              <TouchableOpacity
                onPress={() => router.push('/researcher/dashboard' as any)}
                className="bg-purple-600 rounded-xl py-3 px-6"
              >
                <Text className="text-white font-semibold">Start Exploring</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View className="bg-white border-t border-gray-200 flex-row">
        <NavButton icon="🏠" label="Home" onPress={() => router.push('/researcher/dashboard')} />
        <NavButton icon="🔍" label="Search" onPress={() => router.push('/researcher/dashboard' as any)} />
        <NavButton icon="⭐" label="Favorites" active onPress={() => {}} />
        <NavButton icon="👤" label="Profile" onPress={() => router.push('/researcher/dashboard' as any)} />
      </View>
    </View>
  );
}

function FavoriteCard({ favorite, onRemove }: any) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'trial': return '🔬';
      case 'expert': return '👨‍⚕️';
      case 'publication': return '📚';
      default: return '⭐';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'trial': return 'Clinical Trial';
      case 'expert': return 'Collaborator';
      case 'publication': return 'Publication';
      default: return 'Favorite';
    }
  };

  return (
    <View className="bg-white rounded-2xl p-4 shadow-sm">
      <View className="flex-row items-start justify-between mb-3">
        <View className="flex-row items-center flex-1">
          <Text className="text-3xl mr-3">{getIcon(favorite.type)}</Text>
          <View className="flex-1">
            <Text className="text-gray-900 font-semibold text-base mb-1">
              {favorite.item?.title || favorite.item?.name || 'Unknown'}
            </Text>
            <Text className="text-purple-600 text-sm font-medium">
              {getTypeLabel(favorite.type)}
            </Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={onRemove}
          className="bg-red-100 rounded-full p-2"
        >
          <Text className="text-red-600 text-sm">✕</Text>
        </TouchableOpacity>
      </View>

      {favorite.item?.description && (
        <Text className="text-gray-600 text-sm mb-3">
          {favorite.item.description.length > 100
            ? favorite.item.description.substring(0, 100) + '...'
            : favorite.item.description}
        </Text>
      )}

      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-2">
          {favorite.item?.status && (
            <View className="bg-green-100 rounded-full px-3 py-1">
              <Text className="text-green-700 text-xs font-semibold">{favorite.item.status}</Text>
            </View>
          )}
          {favorite.item?.phase && (
            <View className="bg-blue-100 rounded-full px-3 py-1">
              <Text className="text-blue-700 text-xs font-semibold">{favorite.item.phase}</Text>
            </View>
          )}
        </View>
        <Text className="text-gray-500 text-xs">
          Added {new Date(favorite.createdAt).toLocaleDateString()}
        </Text>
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

export default function ResearcherFavorites() {
  return (
    <AuthGuard requiredRole="RESEARCHER">
      <ResearcherFavoritesContent />
    </AuthGuard>
  );
}
