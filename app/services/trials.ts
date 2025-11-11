import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_CONFIG } from '@/config/api.config';

const API_BASE_URL = API_CONFIG.API_URL;

interface ClinicalTrial {
  id: string;
  title: string;
  summary?: string;
  phase: string;
  status: string;
  locations: string[];
  eligibility?: string;
  tags: string[];
  ownerId?: string;
  owner?: any;
  createdAt: string;
  updatedAt: string;
}

class TrialService {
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

  async listTrials(params?: {
    limit?: number;
    offset?: number;
  }): Promise<{ trials: ClinicalTrial[]; total: number }> {
    const queryParams = new URLSearchParams();
    if (params?.limit) queryParams.append('limit', String(params.limit));
    if (params?.offset) queryParams.append('offset', String(params.offset));

    return this.request(`/clinical-trials?${queryParams.toString()}`);
  }

  async searchTrials(params: {
    q?: string;
    phase?: string;
    status?: string;
    location?: string;
    limit?: number;
    offset?: number;
  }): Promise<{ trials: ClinicalTrial[]; total: number }> {
    const queryParams = new URLSearchParams();
    if (params.q) queryParams.append('q', params.q);
    if (params.phase) queryParams.append('phase', params.phase);
    if (params.status) queryParams.append('status', params.status);
    if (params.location) queryParams.append('location', params.location);
    if (params.limit) queryParams.append('limit', String(params.limit));
    if (params.offset) queryParams.append('offset', String(params.offset));

    return this.request(`/clinical-trials/search?${queryParams.toString()}`);
  }

  async getTrialById(id: string): Promise<ClinicalTrial> {
    return this.request(`/clinical-trials/${id}`);
  }

  async createTrial(data: {
    title: string;
    summary?: string;
    phase: string;
    status: string;
    locations: string[];
    eligibility?: string;
    tags?: string[];
  }): Promise<ClinicalTrial> {
    return this.request('/clinical-trials', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateTrial(id: string, data: Partial<{
    title: string;
    summary: string;
    phase: string;
    status: string;
    locations: string[];
    eligibility: string;
    tags: string[];
  }>): Promise<ClinicalTrial> {
    return this.request(`/clinical-trials/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }
}

export const trialService = new TrialService();
export type { ClinicalTrial };
