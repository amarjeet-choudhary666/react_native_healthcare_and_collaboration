import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_CONFIG } from '@/config/api.config';

const API_BASE_URL = API_CONFIG.API_URL || "http://localhost:3000/";

interface PatientProfile {
  id: string;
  userId: string;
  conditions: string[];
  preferRemote: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ResearcherProfile {
  id: string;
  userId: string;
  specialties: string[];
  interests: string[];
  availability: boolean;
  orcid?: string;
  researchgate?: string;
  publications?: any[];
  trials?: any[];
  createdAt: string;
  updatedAt: string;
}

class ProfileService {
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

  // Patient Profile APIs
  async getPatientProfile(userId: string): Promise<PatientProfile> {
    return this.request(`/patient-profiles/${userId}`);
  }

  async createPatientProfile(data: {
    userId: string;
    conditions?: string[];
    preferRemote?: boolean;
  }): Promise<PatientProfile> {
    return this.request('/patient-profiles', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updatePatientProfile(userId: string, data: {
    conditions?: string[];
    preferRemote?: boolean;
  }): Promise<PatientProfile> {
    return this.request(`/patient-profiles/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Researcher Profile APIs
  async getResearcherProfile(userId: string): Promise<ResearcherProfile> {
    return this.request(`/researcher-profiles/${userId}`);
  }

  async createResearcherProfile(data: {
    userId: string;
    specialties?: string[];
    interests?: string[];
    availability?: boolean;
    orcid?: string;
    researchgate?: string;
  }): Promise<ResearcherProfile> {
    return this.request('/researcher-profiles', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateResearcherProfile(userId: string, data: {
    specialties?: string[];
    interests?: string[];
    availability?: boolean;
    orcid?: string;
    researchgate?: string;
  }): Promise<ResearcherProfile> {
    return this.request(`/researcher-profiles/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async listResearchers(params?: {
    specialty?: string;
    location?: string;
    availability?: boolean;
    search?: string;
    limit?: number;
    offset?: number;
  }): Promise<{ researchers: any[]; total: number }> {
    const queryParams = new URLSearchParams();
    if (params?.specialty) queryParams.append('specialty', params.specialty);
    if (params?.location) queryParams.append('location', params.location);
    if (params?.availability !== undefined) queryParams.append('availability', String(params.availability));
    if (params?.search) queryParams.append('search', params.search);
    if (params?.limit) queryParams.append('limit', String(params.limit));
    if (params?.offset) queryParams.append('offset', String(params.offset));

    return this.request(`/researcher-profiles?${queryParams.toString()}`);
  }

  async importPublications(userId: string, data: {
    orcid?: string;
    researchgate?: string;
  }): Promise<ResearcherProfile> {
    return this.request(`/researcher-profiles/${userId}/import-publications`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }
}

export const profileService = new ProfileService();
export type { PatientProfile, ResearcherProfile };
