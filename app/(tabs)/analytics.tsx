import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Sparkles, ShoppingBag, Drama, Plane } from 'lucide-react-native';
import { PieChart } from 'react-native-gifted-charts';

export default function AnalyticsScreen() {
  const pieData = [
    { value: 65, color: '#556B2F', focused: true }, // Low-Regret
    { value: 35, color: '#E8DFD8' }, // High-Regret Placeholder (Wait, mockup shows #E5C3C3 or similar, let's use a soft red/pink)
  ];

  const pieData2 = [
    { value: 65, color: '#556B2F' }, 
    { value: 35, color: '#E5E2DB' }, 
  ];

  return (
    <SafeAreaView className="flex-1 bg-[#FAF8F5]">
      <ScrollView className="flex-1 px-5 pt-8" contentContainerStyle={{ paddingBottom: 100 }}>
        <Text className="text-3xl font-bold text-[#11181C]">Analytics</Text>
        <Text className="text-[#8E8E93] mt-1 mb-6">Monthly spending distribution</Text>

        {/* Donut Chart Card */}
        <View className="bg-[#F5F2EC] rounded-[32px] p-8 items-center mb-6">
          <View className="relative items-center justify-center">
            <PieChart
              donut
              radius={85}
              innerRadius={60}
              data={[
                { value: 70, color: '#556B2F' },
                { value: 30, color: '#E3E0DA' }
              ]}
              centerLabelComponent={() => {
                return (
                  <View className="items-center justify-center">
                    <Text className="text-2xl font-bold text-[#11181C]">₺2,450</Text>
                    <Text className="text-xs text-[#8E8E93] mt-1">Total Spent</Text>
                  </View>
                );
              }}
            />
          </View>
          <View className="flex-row items-center mt-6 gap-x-6">
            <View className="flex-row items-center gap-x-2">
              <View className="w-3 h-3 rounded-full bg-[#556B2F]" />
              <Text className="text-xs text-[#11181C]">Low-Regret</Text>
            </View>
            <View className="flex-row items-center gap-x-2">
              <View className="w-3 h-3 rounded-full bg-[#E5A1A1]" />
              <Text className="text-xs text-[#11181C]">High-Regret</Text>
            </View>
          </View>
        </View>

        {/* Weekly Insight Card */}
        <View className="bg-[#D7EED1] rounded-[32px] p-6 mb-8">
          <View className="bg-[#E9F5E5] w-12 h-12 rounded-2xl items-center justify-center mb-4">
            <Sparkles color="#556B2F" size={24} />
          </View>
          <Text className="text-[#556B2F] font-semibold text-lg mb-2">Weekly Insight</Text>
          <Text className="text-[#556B2F] mb-6 leading-5">
            You spent 12% less on "High-Regret" categories compared to last month. Keep up the pistachio trend!
          </Text>
          <TouchableOpacity className="bg-[#556B2F] self-start px-6 py-3 rounded-full">
            <Text className="text-white font-medium">Full Report</Text>
          </TouchableOpacity>
        </View>

        {/* Top Categories */}
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-xl font-semibold text-[#11181C]">Top Categories</Text>
          <TouchableOpacity>
            <Text className="text-[#556B2F]">View all</Text>
          </TouchableOpacity>
        </View>

        <View className="gap-y-3 mb-8">
          <CategoryItem 
            icon={<ShoppingBag color="#556B2F" size={20} />}
            title="Grocery & Essentials"
            subtitle="Low-Regret • 12 transactions"
            amount="₺840.00"
            trend="+2.4%"
            trendColor="text-[#556B2F]"
          />
          <CategoryItem 
            icon={<Drama color="#B04040" size={20} />}
            iconBg="bg-[#F5E6E6]"
            title="Entertainment"
            subtitle="High-Regret • 4 transactions"
            amount="₺320.00"
            trend="-15%"
            trendColor="text-[#B04040]"
          />
          <CategoryItem 
            icon={<Plane color="#556B2F" size={20} />}
            title="Wellness & Health"
            subtitle="Low-Regret • 3 transactions"
            amount="₺150.00"
            trend="Stable"
            trendColor="text-[#556B2F]"
          />
        </View>

        {/* Optimize Growth */}
        <View className="bg-[#1C1614] rounded-[32px] p-6 mb-10 overflow-hidden relative">
          <View className="absolute right-0 bottom-0 opacity-20">
            {/* Fake chart background lines */}
            <View className="h-40 w-40 bg-[#556B2F] rounded-full blur-3xl" />
          </View>
          <Text className="text-white text-xl font-semibold mb-2">Optimize Growth</Text>
          <Text className="text-[#A09F9E] mb-6 leading-5 pr-8">
            Switch to High-Yield savings based on your excess Low-Regret balance.
          </Text>
          <TouchableOpacity className="bg-[#556B2F] self-start px-6 py-3 rounded-full">
            <Text className="text-white font-medium">Get Started</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

function CategoryItem({ icon, iconBg = "bg-[#E6EADB]", title, subtitle, amount, trend, trendColor }: any) {
  return (
    <View className="bg-[#F5F2EC] rounded-2xl p-4 flex-row items-center">
      <View className={`${iconBg} w-12 h-12 rounded-xl items-center justify-center mr-4`}>
        {icon}
      </View>
      <View className="flex-1">
        <Text className="text-[#11181C] font-medium text-base mb-1">{title}</Text>
        <Text className="text-[#8E8E93] text-xs">{subtitle}</Text>
      </View>
      <View className="items-end">
        <Text className="text-[#11181C] font-semibold text-sm mb-1">{amount}</Text>
        <Text className={`text-xs ${trendColor}`}>{trend}</Text>
      </View>
    </View>
  );
}
