import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Shirt, Smile, Gamepad2, Car, Pizza, PlaySquare, Check,
  ChevronRight, User, DollarSign, Target,
} from 'lucide-react-native';
import Slider from '@react-native-community/slider';
import { useRouter } from 'expo-router';
import { useStore } from '@/store/useStore';

// ─────────────────────────────────────────
// Types
// ─────────────────────────────────────────
type Category = {
  id: string;
  title: string;
  icon: any;
  selected: boolean;
  regret: number;
};

const INITIAL_CATEGORIES: Category[] = [
  { id: 'apparel',       title: 'Apparel',       icon: Shirt,      selected: true,  regret: 7 },
  { id: 'makeup',        title: 'Makeup',         icon: Smile,      selected: true,  regret: 4 },
  { id: 'gaming',        title: 'Gaming',         icon: Gamepad2,   selected: false, regret: 0 },
  { id: 'taxi',          title: 'Taxi',           icon: Car,        selected: true,  regret: 9 },
  { id: 'fastfood',      title: 'Fast Food',      icon: Pizza,      selected: true,  regret: 8 },
  { id: 'subscriptions', title: 'Subscriptions',  icon: PlaySquare, selected: true,  regret: 5 },
];

// ─────────────────────────────────────────
// Step indicator
// ─────────────────────────────────────────
function StepDots({ current, total }: { current: number; total: number }) {
  return (
    <View className="flex-row items-center justify-center gap-x-2 mb-8">
      {Array.from({ length: total }).map((_, i) => (
        <View
          key={i}
          className={`h-2 rounded-full ${i === current ? 'w-6 bg-[#556B2F]' : 'w-2 bg-[#E6E3DB]'}`}
        />
      ))}
    </View>
  );
}

// ─────────────────────────────────────────
// Main
// ─────────────────────────────────────────
export default function OnboardingScreen() {
  const router = useRouter();
  const setProfile = useStore((s) => s.setProfile);

  const [step, setStep] = useState(0); // 0 | 1 | 2

  // Step 0 – Profile
  const [name, setName] = useState('');
  const [currency, setCurrency] = useState('₺');

  // Step 1 – Salary
  const [monthlyIncome, setMonthlyIncome] = useState('');
  const [weeklyHours, setWeeklyHours] = useState('40');

  // Step 2 – Focus categories
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);

  // ── derived ──
  const monthly = parseFloat(monthlyIncome.replace(',', '.')) || 0;
  const hours   = parseFloat(weeklyHours.replace(',', '.')) || 40;
  const hourlyWage = monthly > 0 ? (monthly / (hours * 4.33)).toFixed(2) : '–';

  // ── handlers ──
  const toggleCategory = (id: string) =>
    setCategories(categories.map((c) => (c.id === id ? { ...c, selected: !c.selected } : c)));

  const updateRegret = (id: string, value: number) =>
    setCategories(categories.map((c) => (c.id === id ? { ...c, regret: value } : c)));

  const goNext = () => setStep((s) => s + 1);

  const finish = () => {
    setProfile({
      name,
      currency,
      monthlyIncome: monthly,
      weeklyWorkHours: hours,
      hourlyWage: parseFloat(hourlyWage) || 0,
      focusCategories: categories
        .filter((c) => c.selected)
        .map((c) => ({ id: c.id, regret: c.regret })),
    });
    router.replace('/(tabs)/');
  };

  // ─────────────────────────────────────────
  // Step 0 – Profile
  // ─────────────────────────────────────────
  if (step === 0) {
    return (
      <SafeAreaView className="flex-1 bg-[#FAF8F5]">
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          className="flex-1"
        >
          <ScrollView
            className="flex-1 px-6 pt-10"
            contentContainerStyle={{ paddingBottom: 100 }}
            keyboardShouldPersistTaps="handled"
          >
            <StepDots current={0} total={3} />

            {/* Icon */}
            <View className="w-14 h-14 rounded-2xl bg-[#EAF5E1] items-center justify-center mb-6">
              <User color="#556B2F" size={28} />
            </View>

            <Text className="text-3xl font-bold text-[#11181C] mb-3">
              Let's get to know you
            </Text>
            <Text className="text-[#8E8E93] text-base leading-6 mb-10 pr-4">
              Tell us a bit about yourself so we can personalise your experience.
            </Text>

            {/* Name */}
            <Text className="text-xs text-[#556B2F] tracking-widest uppercase mb-2">
              Your name
            </Text>
            <View className="bg-[#F5F2EC] rounded-2xl px-4 mb-6">
              <TextInput
                className="py-4 text-[#11181C] text-base"
                placeholder="e.g. Begüm"
                placeholderTextColor="#C7C7CC"
                value={name}
                onChangeText={setName}
                returnKeyType="next"
              />
            </View>

            {/* Currency */}
            <Text className="text-xs text-[#556B2F] tracking-widest uppercase mb-3">
              Currency
            </Text>
            <View className="flex-row gap-x-3 mb-10">
              {['₺', '$', '€', '£'].map((c) => (
                <TouchableOpacity
                  key={c}
                  onPress={() => setCurrency(c)}
                  className={`flex-1 py-4 rounded-2xl items-center ${
                    currency === c ? 'bg-[#556B2F]' : 'bg-[#F5F2EC]'
                  }`}
                >
                  <Text
                    className={`text-lg font-semibold ${
                      currency === c ? 'text-white' : 'text-[#8E8E93]'
                    }`}
                  >
                    {c}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              className={`w-full py-4 rounded-2xl items-center flex-row justify-center ${
                name.trim() ? 'bg-[#C6E2A5]' : 'bg-[#E6E3DB]'
              }`}
              onPress={goNext}
              disabled={!name.trim()}
              activeOpacity={0.8}
            >
              <Text
                className={`font-medium text-lg mr-2 ${
                  name.trim() ? 'text-[#556B2F]' : 'text-[#8E8E93]'
                }`}
              >
                Continue
              </Text>
              <ChevronRight color={name.trim() ? '#556B2F' : '#8E8E93'} size={18} />
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  // ─────────────────────────────────────────
  // Step 1 – Salary
  // ─────────────────────────────────────────
  if (step === 1) {
    const canContinue = monthly > 0 && hours > 0;

    return (
      <SafeAreaView className="flex-1 bg-[#FAF8F5]">
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          className="flex-1"
        >
          <ScrollView
            className="flex-1 px-6 pt-10"
            contentContainerStyle={{ paddingBottom: 100 }}
            keyboardShouldPersistTaps="handled"
          >
            <StepDots current={1} total={3} />

            <View className="w-14 h-14 rounded-2xl bg-[#EAF5E1] items-center justify-center mb-6">
              <DollarSign color="#556B2F" size={28} />
            </View>

            <Text className="text-3xl font-bold text-[#11181C] mb-3">
              Your earning rate
            </Text>
            <Text className="text-[#8E8E93] text-base leading-6 mb-10 pr-4">
              We'll use this to show the real cost of purchases — in hours of your life.
            </Text>

            {/* Monthly income */}
            <Text className="text-xs text-[#556B2F] tracking-widest uppercase mb-2">
              Monthly net income ({currency})
            </Text>
            <View className="bg-[#F5F2EC] rounded-2xl px-4 mb-6 flex-row items-center">
              <Text className="text-[#556B2F] font-semibold text-lg mr-2">{currency}</Text>
              <TextInput
                className="flex-1 py-4 text-[#11181C] text-base"
                placeholder="e.g. 30000"
                placeholderTextColor="#C7C7CC"
                value={monthlyIncome}
                onChangeText={setMonthlyIncome}
                keyboardType="decimal-pad"
                returnKeyType="next"
              />
            </View>

            {/* Weekly hours */}
            <Text className="text-xs text-[#556B2F] tracking-widest uppercase mb-2">
              Weekly work hours
            </Text>
            <View className="bg-[#F5F2EC] rounded-2xl px-4 mb-8 flex-row items-center">
              <TextInput
                className="flex-1 py-4 text-[#11181C] text-base"
                placeholder="40"
                placeholderTextColor="#C7C7CC"
                value={weeklyHours}
                onChangeText={setWeeklyHours}
                keyboardType="decimal-pad"
                returnKeyType="done"
              />
              <Text className="text-[#8E8E93]">hrs / week</Text>
            </View>

            {/* Calculated hourly wage card */}
            {canContinue && (
              <View className="bg-[#EAF5E1] rounded-3xl p-5 mb-8">
                <Text className="text-xs text-[#556B2F] tracking-widest uppercase mb-1">
                  Your hourly rate
                </Text>
                <Text className="text-4xl font-bold text-[#556B2F]">
                  {currency}{hourlyWage}
                </Text>
                <Text className="text-[#8E8E93] text-sm mt-1">
                  based on {hours}h/week × 4.33 weeks
                </Text>
              </View>
            )}

            <TouchableOpacity
              className={`w-full py-4 rounded-2xl items-center flex-row justify-center ${
                canContinue ? 'bg-[#C6E2A5]' : 'bg-[#E6E3DB]'
              }`}
              onPress={goNext}
              disabled={!canContinue}
              activeOpacity={0.8}
            >
              <Text
                className={`font-medium text-lg mr-2 ${
                  canContinue ? 'text-[#556B2F]' : 'text-[#8E8E93]'
                }`}
              >
                Continue
              </Text>
              <ChevronRight color={canContinue ? '#556B2F' : '#8E8E93'} size={18} />
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  // ─────────────────────────────────────────
  // Step 2 – Focus categories
  // ─────────────────────────────────────────
  return (
    <SafeAreaView className="flex-1 bg-[#FAF8F5]">
      <ScrollView
        className="flex-1 px-6 pt-10"
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <StepDots current={2} total={3} />

        <View className="w-14 h-14 rounded-2xl bg-[#EAF5E1] items-center justify-center mb-6">
          <Target color="#556B2F" size={28} />
        </View>

        <Text className="text-3xl font-bold text-[#11181C] mb-3">Define your focus</Text>
        <Text className="text-[#8E8E93] text-base leading-6 mb-8 pr-4">
          Where do you want to cut back? Rate how much each category bothers you.
        </Text>

        <View className="gap-y-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <View
                key={category.id}
                className={`rounded-3xl p-5 ${category.selected ? 'bg-[#F5F2EC]' : 'bg-[#F5F2EC]/60'}`}
              >
                <TouchableOpacity
                  className="flex-row items-center justify-between"
                  onPress={() => toggleCategory(category.id)}
                  activeOpacity={0.7}
                >
                  <View className="flex-row items-center">
                    <View
                      className={`w-12 h-12 rounded-xl items-center justify-center mr-4 ${
                        category.selected ? 'bg-[#EAF5E1]' : 'bg-[#E6E3DB]'
                      }`}
                    >
                      <Icon color={category.selected ? '#556B2F' : '#8E8E93'} size={20} />
                    </View>
                    <Text
                      className={`text-lg ${
                        category.selected ? 'text-[#11181C] font-medium' : 'text-[#8E8E93]'
                      }`}
                    >
                      {category.title}
                    </Text>
                  </View>
                  <View
                    className={`w-6 h-6 rounded-md items-center justify-center ${
                      category.selected ? 'bg-[#556B2F]' : 'bg-white border border-[#D9D9D9]'
                    }`}
                  >
                    {category.selected && <Check color="white" size={16} strokeWidth={3} />}
                  </View>
                </TouchableOpacity>

                {category.selected && (
                  <View className="mt-6">
                    <View className="flex-row justify-between items-center mb-4">
                      <Text className="text-[10px] text-[#556B2F] tracking-widest uppercase flex-1 mr-4">
                        How much does this spending bother you?
                      </Text>
                      <Text className="text-[#556B2F] font-semibold">{category.regret}/10</Text>
                    </View>
                    <Slider
                      style={{ width: '100%', height: 40 }}
                      minimumValue={0}
                      maximumValue={10}
                      step={1}
                      value={category.regret}
                      onValueChange={(val) => updateRegret(category.id, val)}
                      minimumTrackTintColor="#E6E3DB"
                      maximumTrackTintColor="#E6E3DB"
                      thumbTintColor="#556B2F"
                    />
                  </View>
                )}
              </View>
            );
          })}
        </View>

        <View className="mt-10 mb-8 items-center">
          <TouchableOpacity
            className="w-full bg-[#C6E2A5] py-4 rounded-2xl items-center mb-4"
            onPress={finish}
            activeOpacity={0.8}
          >
            <Text className="text-[#556B2F] font-medium text-lg">Complete Profile</Text>
          </TouchableOpacity>
          <Text className="text-[#8E8E93] text-sm text-center px-6">
            You can adjust these settings later in Analytics.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
