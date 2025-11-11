import { View, Text, TouchableOpacity, ScrollView, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';

export default function LandingPage() {
  const router = useRouter();
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View className="flex-1 bg-gradient-to-br from-blue-50 to-purple-50">
      <StatusBar style="dark" />
      
      <ScrollView className="flex-1" contentContainerClassName="min-h-full">
        <Animated.View style={{ opacity: fadeAnim }} className="flex-1 px-6 py-12">
          {/* Logo/Header */}
          <View className="items-center mt-16 mb-8">
            <View className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-full p-6 mb-6 shadow-lg">
              <Text className="text-6xl">🏥</Text>
            </View>
            
            <Text className="text-4xl font-bold text-gray-900 text-center mb-3">
              CuraLink
            </Text>
            
            <Text className="text-lg text-gray-600 text-center px-4">
              Connecting Patients & Researchers
            </Text>
          </View>

          {/* Value Proposition */}
          <View className="bg-white rounded-3xl p-6 mb-8 shadow-md">
            <Text className="text-gray-700 text-base text-center leading-6">
              Discover relevant clinical trials, connect with health experts, 
              and access the latest medical research — all in one place.
            </Text>
          </View>

          {/* Features */}
          <View className="mb-8 gap-4">
            <FeatureCard 
              icon="🔬" 
              title="Clinical Trials" 
              description="Find trials that match your condition"
            />
            <FeatureCard 
              icon="👨‍⚕️" 
              title="Health Experts" 
              description="Connect with specialists worldwide"
            />
            <FeatureCard 
              icon="📚" 
              title="Publications" 
              description="Access latest medical research"
            />
            <FeatureCard 
              icon="💬" 
              title="Forums" 
              description="Engage in meaningful discussions"
            />
          </View>

          {/* CTA Buttons */}
          <View className="gap-4 mb-8">
            <TouchableOpacity
              onPress={() => router.push('/onboarding/patient')}
              className="bg-blue-600 rounded-2xl py-5 px-6 shadow-lg active:opacity-80"
            >
              <Text className="text-white text-center text-lg font-bold mb-1">
                I am a Patient or Caregiver
              </Text>
              <Text className="text-blue-100 text-center text-sm">
                Find trials, experts & research
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push('/onboarding/researcher')}
              className="bg-purple-600 rounded-2xl py-5 px-6 shadow-lg active:opacity-80"
            >
              <Text className="text-white text-center text-lg font-bold mb-1">
                I am a Researcher
              </Text>
              <Text className="text-purple-100 text-center text-sm">
                Collaborate & manage trials
              </Text>
            </TouchableOpacity>
          </View>

          {/* Already have account */}
          <TouchableOpacity
            onPress={() => router.push('/login')}
            className="py-4"
          >
            <Text className="text-gray-600 text-center text-base">
              Already have an account?{' '}
              <Text className="text-blue-600 font-semibold">Sign In</Text>
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <View className="bg-white rounded-2xl p-4 flex-row items-center shadow-sm">
      <Text className="text-4xl mr-4">{icon}</Text>
      <View className="flex-1">
        <Text className="text-gray-900 font-semibold text-base mb-1">{title}</Text>
        <Text className="text-gray-600 text-sm">{description}</Text>
      </View>
    </View>
  );
}
