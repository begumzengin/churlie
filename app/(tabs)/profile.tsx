import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, DollarSign, Clock, Target, LogOut, ChevronRight, Settings } from 'lucide-react-native';
import { useStore } from '@/store/useStore';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const profile = useStore((state) => state.profile);
  const clearAll = useStore((state) => state.clearAll);
  const router = useRouter();

  const handleLogout = () => {
    clearAll();
    router.replace('/login');
  };

  if (!profile) {
    return (
      <SafeAreaView className="flex-1 bg-[#FAF8F5] items-center justify-center p-6">
        <Text className="text-lg text-[#8E8E93] text-center mb-6">No profile data found.</Text>
        <TouchableOpacity 
          onPress={() => router.replace('/onboarding')}
          className="bg-[#556B2F] px-8 py-4 rounded-2xl"
        >
          <Text className="text-white font-medium">Complete Onboarding</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#FAF8F5]">
      <ScrollView className="flex-1 px-6 pt-10" contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Profile Header */}
        <View className="items-center mb-10">
          <View className="w-24 h-24 bg-[#556B2F] rounded-[32px] items-center justify-center mb-4 shadow-lg shadow-[#556B2F]/20">
            <Text className="text-white text-4xl font-bold">{profile.name.charAt(0).toUpperCase()}</Text>
          </View>
          <Text className="text-2xl font-bold text-[#11181C]">{profile.name}</Text>
          <Text className="text-[#8E8E93] mt-1">Free Tier Member</Text>
        </View>

        {/* Financial Info Section */}
        <Text className="text-xs text-[#556B2F] tracking-[2px] uppercase font-bold mb-4">Financial Overview</Text>
        
        <View className="bg-white rounded-[32px] p-6 mb-8 shadow-sm">
          <ProfileInfoRow 
            icon={<DollarSign color="#556B2F" size={20} />} 
            label="Monthly Income" 
            value={`${profile.currency}${profile.monthlyIncome.toLocaleString()}`} 
          />
          <View className="h-[1px] bg-[#F5F2EC] my-4" />
          <ProfileInfoRow 
            icon={<Clock color="#556B2F" size={20} />} 
            label="Work Hours" 
            value={`${profile.weeklyWorkHours} hrs / week`} 
          />
          <View className="h-[1px] bg-[#F5F2EC] my-4" />
          <ProfileInfoRow 
            icon={<Target color="#556B2F" size={20} />} 
            label="Hourly Rate" 
            value={`${profile.currency}${profile.hourlyWage.toFixed(2)}`} 
          />
        </View>

        {/* Categories Section */}
        <Text className="text-xs text-[#556B2F] tracking-[2px] uppercase font-bold mb-4">Focus Areas</Text>
        <View className="bg-white rounded-[32px] p-6 mb-8 shadow-sm">
          {profile.focusCategories.map((cat, idx) => (
            <React.Fragment key={cat.id}>
              <View className="flex-row items-center justify-between">
                <Text className="text-[#11181C] font-medium capitalize">{cat.id}</Text>
                <View className="flex-row items-center">
                  <Text className="text-[#556B2F] font-bold mr-1">{cat.regret}</Text>
                  <Text className="text-[#8E8E93] text-xs">/10</Text>
                </View>
              </View>
              {idx < profile.focusCategories.length - 1 && <View className="h-[1px] bg-[#F5F2EC] my-4" />}
            </React.Fragment>
          ))}
        </View>

        {/* Settings / Actions */}
        <TouchableOpacity className="flex-row items-center justify-between bg-white p-5 rounded-2xl mb-4 shadow-sm">
          <View className="flex-row items-center">
            <Settings color="#11181C" size={20} />
            <Text className="text-[#11181C] font-medium ml-4">Edit Profile</Text>
          </View>
          <ChevronRight color="#8E8E93" size={18} />
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={handleLogout}
          className="flex-row items-center justify-between bg-[#FCEAEA] p-5 rounded-2xl shadow-sm"
        >
          <View className="flex-row items-center">
            <LogOut color="#B04040" size={20} />
            <Text className="text-[#B04040] font-medium ml-4">Log Out</Text>
          </View>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

function ProfileInfoRow({ icon, label, value }: { icon: any, label: string, value: string }) {
  return (
    <View className="flex-row items-center justify-between">
      <View className="flex-row items-center">
        <View className="w-10 h-10 bg-[#F5F8E9] rounded-xl items-center justify-center mr-4">
          {icon}
        </View>
        <Text className="text-[#8E8E93]">{label}</Text>
      </View>
      <Text className="text-[#11181C] font-bold text-lg">{value}</Text>
    </View>
  );
}
