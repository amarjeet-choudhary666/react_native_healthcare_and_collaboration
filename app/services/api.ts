import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_CONFIG } from '@/config/api.config';

const API_BASE_URL = API_CONFIG.API_URL || "http://localhost:3000/";

const USE_MOCK_MODE = false; // Set to true if backend connection fails

interface ApiResponse<T> {
  statusCode: number;
  data: T;
  message: string;
  success: boolean;
}

interface LoginResponse {
  user: {
    id: string;
    email: string;
    name: string;
    role: 'PATIENT' | 'RESEARCHER' | 'ADMIN';
    bio?: string;
    location?: string;
    patientProfile?: any;
    researcher?: any;
  };
  accessToken: string;
  refreshToken: string;
}

interface RegisterData {
  email: string;
  name: string;
  password: string;
  phone?: string;
  role?: 'PATIENT' | 'RESEARCHER' | 'ADMIN';
  bio?: string;
  location?: string;
}

class ApiService {
  private TOKEN_EXPIRY_TIME = 60 * 60 * 1000; // 1 hour in milliseconds

  private async getAuthToken(): Promise<string | null> {
    const token = await AsyncStorage.getItem('accessToken');
    const tokenTimestamp = await AsyncStorage.getItem('tokenTimestamp');

    if (token && tokenTimestamp) {
      const now = Date.now();
      const tokenTime = parseInt(tokenTimestamp);

      if (now - tokenTime > this.TOKEN_EXPIRY_TIME) {
        // Token expired, clear it and return null
        await this.clearExpiredToken();
        return null;
      }
    }

    return token;
  }

  private async clearExpiredToken(): Promise<void> {
    await AsyncStorage.multiRemove([
      'accessToken',
      'refreshToken',
      'userId',
      'userName',
      'userRole',
      'tokenTimestamp',
    ]);
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const token = await this.getAuthToken();
      
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      console.log('API Request:', `${API_BASE_URL}${endpoint}`);

      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      return data;
    } catch (error: any) {
      console.error('API Error:', error);
      if (error.message === 'Network request failed') {
        throw new Error('Cannot connect to server. Make sure backend is running.');
      }
      throw error;
    }
  }

  // Auth APIs
  async login(email: string, password: string): Promise<LoginResponse> {
    const response = await this.request<LoginResponse>('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    // Save tokens with timestamp
    await AsyncStorage.setItem('accessToken', response.data.accessToken);
    await AsyncStorage.setItem('refreshToken', response.data.refreshToken);
    await AsyncStorage.setItem('tokenTimestamp', Date.now().toString());
    await AsyncStorage.setItem('userId', response.data.user.id);
    await AsyncStorage.setItem('userName', response.data.user.name);
    await AsyncStorage.setItem('userRole', response.data.user.role);

    return response.data;
  }

  async register(userData: RegisterData): Promise<any> {
    const response = await this.request('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });

    return response.data;
  }

  async logout(): Promise<void> {
    try {
      await this.request('/users/logout', {
        method: 'POST',
      });
    } finally {
      // Clear local storage
      await AsyncStorage.multiRemove([
        'accessToken',
        'refreshToken',
        'userId',
        'userName',
        'userRole',
        'tokenTimestamp',
      ]);
    }
  }

  async getUserById(userId: string): Promise<any> {
    const response = await this.request(`/users/${userId}`, {
      method: 'GET',
    });

    return response.data;
  }

  async updateUser(userId: string, data: Partial<RegisterData>): Promise<any> {
    const response = await this.request(`/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });

    return response.data;
  }

  // Health check
  async healthCheck(): Promise<any> {
    try {
      console.log('Health check URL:', `${API_CONFIG.BASE_URL}/health`);
      const response = await fetch(`${API_CONFIG.BASE_URL}/health`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const data = await response.json();
      console.log('Health check response:', data);
      return data;
    } catch (error) {
      console.error('Health check failed:', error);
      throw error;
    }
  }
}

export const apiService = new ApiService();
export type { LoginResponse, RegisterData };
