import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_CONFIG } from '@/config/api.config';

const API_BASE_URL = API_CONFIG.API_URL;

interface Favorite {
  id: string;
  userId: string;
  trialId?: string;
  publicationId?: string;
  researcherId?: string;
  trial?: any;
  publication?: any;
  researcher?: any;
  createdAt: string;
}

class FavoriteService {
  private async getAuthToken(): Promise<string | null> {
    return await AsyncStorage.getItem('accessToken');
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = await this.getAuthToken();
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data.data;
  }

  async getUserFavorites(userId: string): Promise<Favorite[]> {
    return this.request(`/favorites/user/${userId}`);
  }

  async addFavorite(data: {
    userId: string;
    trialId?: string;
    publicationId?: string;
    researcherId?: string;
  }): Promise<Favorite> {
    return this.request('/favorites', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async removeFavorite(id: string): Promise<void> {
    return this.request(`/favorites/${id}`, {
      method: 'DELETE',
    });
  }
}

export const favoriteService = new FavoriteService();
export type { Favorite };
