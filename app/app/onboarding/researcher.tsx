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

export default function ResearcherOnboarding() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [institution, setInstitution] = useState('');
  const [experience, setExperience] = useState('');

  const handleNext = () => {
    if (step === 1) {
      if (!name || !email || !password) {
        Alert.alert('Error', 'Please fill in all fields');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!specialty) {
        Alert.alert('Error', 'Please enter your specialty');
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
      await AsyncStorage.setItem('userRole', 'RESEARCHER');
      await AsyncStorage.setItem('userName', name);
      await AsyncStorage.setItem('userEmail', email);
      await AsyncStorage.setItem('userSpecialty', specialty);
      await AsyncStorage.setItem('userInstitution', institution);
      await AsyncStorage.setItem('accessToken', 'mock-token');

      Alert.alert('Success', 'Profile created successfully!', [
        { text: 'OK', onPress: () => router.replace('/researcher/dashboard') },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to create profile');
    }
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar style="dark" />

      {/* Header */}
      <View className="bg-purple-600 pt-12 pb-6 px-6">
        <TouchableOpacity onPress={() => step > 1 ? setStep(step - 1) : router.back()}>
          <Text className="text-white text-base">← Back</Text>
        </TouchableOpacity>
        <Text className="text-white text-2xl font-bold mt-4">Researcher Profile</Text>
        <Text className="text-purple-100 text-sm mt-2">Step {step} of 3</Text>
      </View>

      {/* Progress Bar */}
      <View className="h-1 bg-gray-200">
        <View className={`h-full bg-purple-600`} style={{ width: `${(step / 3) * 100}%` }} />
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
              Tell us about your research
            </Text>
            <Text className="text-gray-600 mb-6">
              This helps us personalize your experience
            </Text>

            <View className="mb-6">
              <Text className="text-gray-700 font-semibold mb-2">
                Research Specialty
              </Text>
              <TextInput
                className="bg-gray-100 rounded-xl px-4 py-4 text-base"
                placeholder="e.g., Oncology, Neurology, Cardiology"
                value={specialty}
                onChangeText={setSpecialty}
                multiline
              />
              <Text className="text-gray-500 text-sm mt-2">
                Describe your main research focus
              </Text>
            </View>

            <View className="bg-purple-50 rounded-xl p-4">
              <Text className="text-purple-900 font-semibold mb-2">💡 Examples:</Text>
              <Text className="text-purple-700 text-sm">• "Cancer Research"</Text>
              <Text className="text-purple-700 text-sm">• "Clinical Trials in Diabetes"</Text>
              <Text className="text-purple-700 text-sm">• "Neurological Disorders"</Text>
            </View>
          </View>
        )}

        {step === 3 && (
          <View>
            <Text className="text-2xl font-bold text-gray-900 mb-2">
              Professional details
            </Text>
            <Text className="text-gray-600 mb-6">
              Help us connect you with the right collaborators
            </Text>

            <View className="mb-6">
              <Text className="text-gray-700 font-semibold mb-2">Institution</Text>
              <TextInput
                className="bg-gray-100 rounded-xl px-4 py-4 text-base"
                placeholder="University or Research Center"
                value={institution}
                onChangeText={setInstitution}
              />
              <Text className="text-gray-500 text-sm mt-2">
                Where do you work?
              </Text>
            </View>

            <View className="mb-6">
              <Text className="text-gray-700 font-semibold mb-2">Years of Experience</Text>
              <TextInput
                className="bg-gray-100 rounded-xl px-4 py-4 text-base"
                placeholder="e.g., 5 years"
                value={experience}
                onChangeText={setExperience}
              />
              <Text className="text-gray-500 text-sm mt-2">
                Optional - helps with collaboration matching
              </Text>
            </View>

            <View className="bg-green-50 rounded-xl p-4">
              <Text className="text-green-900 font-semibold mb-2">✓ You're all set!</Text>
              <Text className="text-green-700 text-sm">
                We'll personalize your dashboard with relevant collaborators, trials, and research opportunities.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Next Button */}
      <View className="px-6 py-4 border-t border-gray-200">
        <TouchableOpacity
          onPress={handleNext}
          className="bg-purple-600 rounded-xl py-4 active:opacity-80"
        >
          <Text className="text-white text-center text-lg font-bold">
            {step === 3 ? 'Complete Profile' : 'Continue'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}