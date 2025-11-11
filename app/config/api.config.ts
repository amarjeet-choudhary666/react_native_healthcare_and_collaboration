import { Platform } from 'react-native';
import Constants from 'expo-constants';

// IMPORTANT: Update this with your computer's IP address
// Find your IP: Windows (ipconfig), Mac/Linux (ifconfig)
// Example: If your computer is 192.168.1.5, backend should be at http://192.168.1.5:3000
const YOUR_COMPUTER_IP = '192.168.1.34'; // UPDATE THIS TO YOUR COMPUTER'S IP!

export const getApiBaseUrl = () => {
  // For development, always use your computer's IP
  // This works for both physical devices and emulators
  const baseUrl = `http://${YOUR_COMPUTER_IP}:3000`;
  
  console.log('API Base URL:', baseUrl);
  console.log('Platform:', Platform.OS);
  console.log('Is Device:', Constants.isDevice);
  
  return baseUrl;
};

export const API_CONFIG = {
  BASE_URL: getApiBaseUrl(),
  API_URL: `${getApiBaseUrl()}/api`,
  TIMEOUT: 10000,
};
