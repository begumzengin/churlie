import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Delete, Hourglass, CheckCircle2 } from 'lucide-react-native';
import { useState } from 'react';
import { useStore } from '@/store/useStore';

const { width } = Dimensions.get('window');
const keySize = (width - 80) / 3;

export default function CalculatorScreen() {
  const [price, setPrice] = useState('0');
  const profile = useStore((state) => state.profile);
  
  const hourlyWage = profile?.hourlyWage || 0;
  const numericPrice = parseFloat(price) || 0;
  
  const hours = hourlyWage > 0 ? (numericPrice / hourlyWage).toFixed(1) : '0.0';

  const handleKeyPress = (key: string | number) => {
    setPrice(prev => {
      if (prev === '0' && key !== '.') return String(key);
      if (key === '.' && prev.includes('.')) return prev;
      // Limit to 2 decimal places
      if (prev.includes('.') && prev.split('.')[1].length >= 2) return prev;
      return prev + key;
    });
  };

  const handleDelete = () => {
    setPrice(prev => {
      if (prev.length === 1) return '0';
      return prev.slice(0, -1);
    });
  };

  const handleClear = () => {
    setPrice('0');
  };

  return (
    <SafeAreaView className="flex-1 bg-[#FAF8F5]">
      <View className="flex-1 px-6 pt-10 pb-6 justify-between">
        
        {/* Top Section */}
        <View className="items-center">
          <Text className="text-[10px] text-[#8E8E93] uppercase tracking-widest font-semibold mb-2 self-start">Product Price</Text>
          <View className="flex-row items-center justify-between w-full bg-[#F5F2EC] rounded-2xl p-5 mb-8">
            <Text className="text-4xl font-semibold text-[#11181C]">₺</Text>
            <Text className="text-4xl font-semibold text-[#11181C] flex-1 text-center">{price}</Text>
            <TouchableOpacity onPress={handleDelete} hitSlop={10}>
              <Delete color="#8E8E93" size={24} />
            </TouchableOpacity>
          </View>

          <View className="bg-[#EDF5D1] p-4 rounded-2xl mb-8">
            <Hourglass color="#556B2F" size={32} />
          </View>

          <Text className="text-xl text-[#11181C] mb-4">This costs you</Text>
          
          <View className="bg-[#F5F8E9] px-6 py-3 rounded-full mb-4">
            <Text className="text-3xl font-bold text-[#11181C]">{hours} hours</Text>
          </View>
          
          <Text className="text-[#8E8E93] mb-8">of your life.</Text>

          {!profile && (
            <Text className="text-red-500 text-xs mb-4 text-center">
              Please complete your profile to see accurate calculations.
            </Text>
          )}

          <TouchableOpacity 
            className={`w-full ${numericPrice > 0 ? 'bg-[#C6E2A5]' : 'bg-[#E6E3DB]'} py-4 rounded-2xl items-center mb-8`}
            disabled={numericPrice === 0}
          >
            <Text className="text-lg text-[#11181C] font-medium">Is it worth it?</Text>
          </TouchableOpacity>
        </View>

        {/* Keypad */}
        <View className="flex-row flex-wrap justify-between gap-y-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, '.', 0].map((key, i) => (
            <TouchableOpacity 
              key={i} 
              onPress={() => handleKeyPress(key)}
              style={{ width: keySize, height: keySize * 0.7 }}
              className="bg-[#F2EFE9] rounded-2xl items-center justify-center"
            >
              <Text className="text-2xl text-[#11181C] font-medium">{key}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity 
            onPress={handleClear}
            style={{ width: keySize, height: keySize * 0.7 }}
            className="bg-[#F2EFE9] rounded-2xl items-center justify-center"
          >
            <CheckCircle2 color="#11181C" size={28} />
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
}
