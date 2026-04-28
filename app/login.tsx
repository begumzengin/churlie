import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Platform, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { supabase } from '@/lib/supabase';
import * as WebBrowser from 'expo-web-browser';
import * as QueryParams from 'expo-auth-session/build/QueryParams';
import { makeRedirectUri } from 'expo-auth-session';

WebBrowser.maybeCompleteAuthSession();

const createSessionFromUrl = async (url: string) => {
  const { params, errorCode } = QueryParams.getQueryParams(url);
  if (errorCode) throw new Error(errorCode);
  const { access_token, refresh_token } = params;

  if (!access_token) return;

  const { data, error } = await supabase.auth.setSession({
    access_token,
    refresh_token,
  });
  if (error) throw error;
  return data;
};

export default function LoginScreen() {
  const router = useRouter();
  const redirectTo = makeRedirectUri();
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo,
          skipBrowserRedirect: true,
        },
      });
      
      if (error) {
        Alert.alert("Login Error", error.message);
        return;
      } 
      
      if (data?.url) {
        const res = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
        if (res.type === 'success') {
          await createSessionFromUrl(res.url);
          // Root layout auth listener will automatically redirect to /(tabs)
        }
      }
    } catch (err: any) {
      Alert.alert("WebBrowser Error", err?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Temporary bypass for testing UI before OAuth is fully configured in Google Cloud
  const bypassLogin = () => {
    router.replace('/onboarding');
  };

  return (
    <SafeAreaView className="flex-1 bg-[#FAF8F5] items-center justify-center px-6">
      <View className="flex-1 justify-center items-center w-full">
        {/* App Branding */}
        <View className="w-24 h-24 bg-[#556B2F] rounded-[32px] items-center justify-center mb-6">
          <Text className="text-white text-5xl font-bold">C</Text>
        </View>
        <Text className="text-4xl font-bold text-[#11181C] mb-2">Churlie</Text>
        <Text className="text-[#8E8E93] text-center mb-16 px-4">
          Understand the true cost of your spending.
        </Text>

        {/* Login Buttons */}
        <TouchableOpacity 
          className="w-full bg-[#FFFFFF] border border-[#E6E3DB] py-4 rounded-2xl items-center flex-row justify-center mb-4 shadow-sm"
          onPress={handleGoogleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#11181C" />
          ) : (
            <>
              {/* Simple 'G' for Google Icon placeholder */}
              <Text className="text-lg font-bold text-[#4285F4] mr-3">G</Text>
              <Text className="text-[#11181C] font-medium text-lg">Continue with Google</Text>
            </>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          className="w-full bg-[#11181C] py-4 rounded-2xl items-center flex-row justify-center mb-8"
        >
          {/* Simple Apple Icon placeholder */}
          <Text className="text-lg font-bold text-white mr-3"></Text>
          <Text className="text-white font-medium text-lg">Continue with Apple</Text>
        </TouchableOpacity>

        {/* Temporary bypass for testing */}
        <TouchableOpacity onPress={bypassLogin}>
          <Text className="text-[#8E8E93] underline mt-4">Bypass login for testing</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
