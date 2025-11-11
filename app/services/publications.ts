import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_CONFIG } from '@/config/api.config';

const API_BASE_URL = API_CONFIG.API_URL;

interface Publication {
  id: string;
  title: string;
  abstract?: string;
  authors: string[];
  journal?: string;
  year: number;
  doi?: string;
  url?: string;
  type?: string;
  researcherId?: string;
  researcher?: any;
  createdAt: string;
  updatedAt: string;
}

class PublicationService {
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

  async listPublications(params?: {
    limit?: number;
    offset?: number;
  }): Promise<{ publications: Publication[]; total: number }> {
    const queryParams = new URLSearchParams();
    if (params?.limit) queryParams.append('limit', String(params.limit));
    if (params?.offset) queryParams.append('offset', String(params.offset));

    return this.request(`/publications?${queryParams.toString()}`);
  }

  async searchPublications(params: {
    q?: string;
    journal?: string;
    type?: string;
    year?: number;
    limit?: number;
    offset?: number;
  }): Promise<{ publications: Publication[]; total: number }> {
    const queryParams = new URLSearchParams();
    if (params.q) queryParams.append('q', params.q);
    if (params.journal) queryParams.append('journal', params.journal);
    if (params.type) queryParams.append('type', params.type);
    if (params.year) queryParams.append('year', String(params.year));
    if (params.limit) queryParams.append('limit', String(params.limit));
    if (params.offset) queryParams.append('offset', String(params.offset));

    return this.request(`/publications/search?${queryParams.toString()}`);
  }

  async getPublicationById(id: string): Promise<Publication> {
    return this.request(`/publications/${id}`);
  }

  async createPublication(data: {
    title: string;
    abstract?: string;
    authors: string[];
    journal?: string;
    year: number;
    doi?: string;
    url?: string;
    type?: string;
    researcherId?: string;
  }): Promise<Publication> {
    return this.request('/publications', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updatePublication(id: string, data: Partial<{
    title: string;
    abstract: string;
    authors: string[];
    journal: string;
    year: number;
    doi: string;
    url: string;
    type: string;
  }>): Promise<Publication> {
    return this.request(`/publications/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }
}

export const publicationService = new PublicationService();
export type { Publication };
