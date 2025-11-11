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
import { AuthGuard } from '@/components/AuthGuard';
import { trialService } from '@/services/trials';

function AddTrialContent() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Trial data
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [phase, setPhase] = useState('');
  const [status, setStatus] = useState('RECRUITING');
  const [locations, setLocations] = useState('');
  const [eligibilityCriteria, setEligibilityCriteria] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [contactInfo, setContactInfo] = useState('');

  const handleNext = () => {
    if (step === 1) {
      if (!title || !description) {
        Alert.alert('Error', 'Please fill in title and description');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!phase) {
        Alert.alert('Error', 'Please select a phase');
        return;
      }
      setStep(3);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    if (!locations || !eligibilityCriteria) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const userId = await AsyncStorage.getItem('userId');
      if (!userId) {
        Alert.alert('Error', 'User not authenticated');
        return;
      }

      const trialData = {
        title,
        summary: description,
        phase,
        status,
        locations: locations.split(',').map(loc => loc.trim()),
        eligibility: eligibilityCriteria,
        tags: [],
      };

      await trialService.createTrial(trialData);

      Alert.alert('Success', 'Trial created successfully!', [
        { text: 'OK', onPress: () => router.push('/researcher/dashboard' as any) },
      ]);
    } catch (error: any) {
      console.error('Error creating trial:', error);
      Alert.alert('Error', error.message || 'Failed to create trial');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar style="light" />

      {/* Header */}
      <View className="bg-purple-600 pt-12 pb-6 px-6">
        <View className="flex-row justify-between items-center">
          <TouchableOpacity onPress={() => step > 1 ? setStep(step - 1) : router.back()}>
            <Text className="text-white text-base">← Back</Text>
          </TouchableOpacity>
          <Text className="text-white text-xl font-bold">Add Clinical Trial</Text>
          <View className="w-8" />
        </View>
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
              Basic Information
            </Text>

            <View className="mb-6">
              <Text className="text-gray-700 font-semibold mb-2">Trial Title *</Text>
              <TextInput
                className="bg-white rounded-xl px-4 py-4 text-base border border-gray-200"
                placeholder="Enter trial title"
                value={title}
                onChangeText={setTitle}
                multiline
              />
            </View>

            <View className="mb-6">
              <Text className="text-gray-700 font-semibold mb-2">Description *</Text>
              <TextInput
                className="bg-white rounded-xl px-4 py-4 text-base border border-gray-200"
                placeholder="Describe the trial purpose and methodology"
                value={description}
                onChangeText={setDescription}
                multiline
                numberOfLines={4}
              />
            </View>
          </View>
        )}

        {step === 2 && (
          <View>
            <Text className="text-2xl font-bold text-gray-900 mb-6">
              Trial Details
            </Text>

            <View className="mb-6">
              <Text className="text-gray-700 font-semibold mb-2">Phase *</Text>
              <View className="flex-row flex-wrap gap-2">
                {['Phase 1', 'Phase 2', 'Phase 3', 'Phase 4'].map((p) => (
                  <TouchableOpacity
                    key={p}
                    onPress={() => setPhase(p)}
                    className={`px-4 py-2 rounded-full border ${
                      phase === p ? 'bg-purple-600 border-purple-600' : 'bg-white border-gray-300'
                    }`}
                  >
                    <Text className={phase === p ? 'text-white' : 'text-gray-700'}>{p}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View className="mb-6">
              <Text className="text-gray-700 font-semibold mb-2">Status</Text>
              <View className="flex-row flex-wrap gap-2">
                {['RECRUITING', 'ACTIVE', 'COMPLETED', 'TERMINATED'].map((s) => (
                  <TouchableOpacity
                    key={s}
                    onPress={() => setStatus(s)}
                    className={`px-4 py-2 rounded-full border ${
                      status === s ? 'bg-purple-600 border-purple-600' : 'bg-white border-gray-300'
                    }`}
                  >
                    <Text className={status === s ? 'text-white' : 'text-gray-700'}>{s}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View className="mb-6">
              <Text className="text-gray-700 font-semibold mb-2">Start Date</Text>
              <TextInput
                className="bg-white rounded-xl px-4 py-4 text-base border border-gray-200"
                placeholder="YYYY-MM-DD"
                value={startDate}
                onChangeText={setStartDate}
              />
            </View>

            <View className="mb-6">
              <Text className="text-gray-700 font-semibold mb-2">End Date</Text>
              <TextInput
                className="bg-white rounded-xl px-4 py-4 text-base border border-gray-200"
                placeholder="YYYY-MM-DD"
                value={endDate}
                onChangeText={setEndDate}
              />
            </View>
          </View>
        )}

        {step === 3 && (
          <View>
            <Text className="text-2xl font-bold text-gray-900 mb-6">
              Additional Information
            </Text>

            <View className="mb-6">
              <Text className="text-gray-700 font-semibold mb-2">Locations *</Text>
              <TextInput
                className="bg-white rounded-xl px-4 py-4 text-base border border-gray-200"
                placeholder="City, Country (separate multiple with commas)"
                value={locations}
                onChangeText={setLocations}
                multiline
              />
            </View>

            <View className="mb-6">
              <Text className="text-gray-700 font-semibold mb-2">Eligibility Criteria *</Text>
              <TextInput
                className="bg-white rounded-xl px-4 py-4 text-base border border-gray-200"
                placeholder="Describe who can participate in this trial"
                value={eligibilityCriteria}
                onChangeText={setEligibilityCriteria}
                multiline
                numberOfLines={4}
              />
            </View>

            <View className="mb-6">
              <Text className="text-gray-700 font-semibold mb-2">Contact Information</Text>
              <TextInput
                className="bg-white rounded-xl px-4 py-4 text-base border border-gray-200"
                placeholder="Email or phone for inquiries"
                value={contactInfo}
                onChangeText={setContactInfo}
              />
            </View>

            <View className="bg-green-50 rounded-xl p-4">
              <Text className="text-green-900 font-semibold mb-2">✓ Ready to Publish</Text>
              <Text className="text-green-700 text-sm">
                Review your information and publish your clinical trial to connect with potential participants.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Next Button */}
      <View className="px-6 py-4 border-t border-gray-200">
        <TouchableOpacity
          onPress={handleNext}
          disabled={loading}
          className={`rounded-xl py-4 ${loading ? 'bg-gray-400' : 'bg-purple-600 active:opacity-80'}`}
        >
          <Text className="text-white text-center text-lg font-bold">
            {loading ? 'Creating...' : step === 3 ? 'Create Trial' : 'Continue'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function AddTrial() {
  return (
    <AuthGuard requiredRole="RESEARCHER">
      <AddTrialContent />
    </AuthGuard>
  );
}