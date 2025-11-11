import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function PatientOnboarding() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [condition, setCondition] = useState('');
  const [location, setLocation] = useState('');
  const [additionalConditions, setAdditionalConditions] = useState<string[]>([]);

  const handleNext = () => {
    if (step === 1) {
      if (!name || !email || !password) {
        Alert.alert('Error', 'Please fill in all fields');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!condition) {
        Alert.alert('Error', 'Please enter your medical condition');
        return;
      }
      setStep(3);
    } else {
      handleComplete();
    }
  };

  const handleComplete = async () => {
    try {
      // Save user data
      await AsyncStorage.setItem('userRole', 'PATIENT');
      await AsyncStorage.setItem('userName', name);
      await AsyncStorage.setItem('userEmail', email);
      await AsyncStorage.setItem('userCondition', condition);
      await AsyncStorage.setItem('userLocation', location);
      await AsyncStorage.setItem('accessToken', 'mock-token');
      
      Alert.alert('Success', 'Profile created successfully!', [
        { text: 'OK', onPress: () => router.replace('/patient/dashboard') },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to create profile');
    }
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar style="dark" />
      
      {/* Header */}
      <View className="bg-blue-600 pt-12 pb-6 px-6">
        <TouchableOpacity onPress={() => step > 1 ? setStep(step - 1) : router.back()}>
          <Text className="text-white text-base">← Back</Text>
        </TouchableOpacity>
        <Text className="text-white text-2xl font-bold mt-4">Patient Profile</Text>
        <Text className="text-blue-100 text-sm mt-2">Step {step} of 3</Text>
      </View>

      {/* Progress Bar */}
      <View className="h-1 bg-gray-200">
        <View className={`h-full bg-blue-600`} style={{ width: `${(step / 3) * 100}%` }} />
      </View>

      <ScrollView className="flex-1 px-6 py-8">
        {step === 1 && (
          <View>
            <Text className="text-2xl font-bold text-gray-900 mb-6">
              Let's get started
            </Text>

            <View className="mb-6">
              <Text className="text-gray-700 font-semibold mb-2">Full Name</Text>
              <TextInput
                className="bg-gray-100 rounded-xl px-4 py-4 text-base"
                placeholder="Enter your name"
                value={name}
                onChangeText={setName}
              />
            </View>

            <View className="mb-6">
              <Text className="text-gray-700 font-semibold mb-2">Email</Text>
              <TextInput
                className="bg-gray-100 rounded-xl px-4 py-4 text-base"
                placeholder="your@email.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View className="mb-6">
              <Text className="text-gray-700 font-semibold mb-2">Password</Text>
              <TextInput
                className="bg-gray-100 rounded-xl px-4 py-4 text-base"
                placeholder="Create a password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>
          </View>
        )}

        {step === 2 && (
          <View>
            <Text className="text-2xl font-bold text-gray-900 mb-2">
              Tell us about your condition
            </Text>
            <Text className="text-gray-600 mb-6">
              This helps us personalize your experience
            </Text>

            <View className="mb-6">
              <Text className="text-gray-700 font-semibold mb-2">
                Primary Condition
              </Text>
              <TextInput
                className="bg-gray-100 rounded-xl px-4 py-4 text-base"
                placeholder="e.g., Brain Cancer, Diabetes, Heart Disease"
                value={condition}
                onChangeText={setCondition}
                multiline
              />
              <Text className="text-gray-500 text-sm mt-2">
                Describe in your own words
              </Text>
            </View>

            <View className="bg-blue-50 rounded-xl p-4">
              <Text className="text-blue-900 font-semibold mb-2">💡 Examples:</Text>
              <Text className="text-blue-700 text-sm">• "I have Glioblastoma"</Text>
              <Text className="text-blue-700 text-sm">• "Type 2 Diabetes"</Text>
              <Text className="text-blue-700 text-sm">• "Lung Cancer Stage 3"</Text>
            </View>
          </View>
        )}

        {step === 3 && (
          <View>
            <Text className="text-2xl font-bold text-gray-900 mb-2">
              Almost done!
            </Text>
            <Text className="text-gray-600 mb-6">
              Help us find relevant experts near you
            </Text>

            <View className="mb-6">
              <Text className="text-gray-700 font-semibold mb-2">Location</Text>
              <TextInput
                className="bg-gray-100 rounded-xl px-4 py-4 text-base"
                placeholder="City, Country"
                value={location}
                onChangeText={setLocation}
              />
              <Text className="text-gray-500 text-sm mt-2">
                Optional - helps find nearby experts
              </Text>
            </View>

            <View className="bg-green-50 rounded-xl p-4">
              <Text className="text-green-900 font-semibold mb-2">✓ You're all set!</Text>
              <Text className="text-green-700 text-sm">
                We'll personalize your dashboard with relevant trials, experts, and research.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Next Button */}
      <View className="px-6 py-4 border-t border-gray-200">
        <TouchableOpacity
          onPress={handleNext}
          className="bg-blue-600 rounded-xl py-4 active:opacity-80"
        >
          <Text className="text-white text-center text-lg font-bold">
            {step === 3 ? 'Complete Profile' : 'Continue'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
