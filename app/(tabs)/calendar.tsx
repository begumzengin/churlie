import React, { useRef, useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar } from 'react-native-calendars';
import { BottomSheetModal, BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import Slider from '@react-native-community/slider';
import { X, Utensils, ShoppingBag, Plane, Plus } from 'lucide-react-native';

export default function CalendarScreen() {
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Dining');
  const [regretLevel, setRegretLevel] = useState(0);

  const handlePresentModalPress = useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  const handleDismissModalPress = useCallback(() => {
    bottomSheetModalRef.current?.dismiss();
  }, []);

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.3}
      />
    ),
    []
  );

  return (
    <SafeAreaView className="flex-1 bg-[#FAF8F5]">
      <View className="flex-1 px-5 pt-8">
        <View className="flex-row items-center justify-between mb-6">
          <View>
            <Text className="text-3xl font-bold text-[#11181C]">October 2024</Text>
            <Text className="text-[#8E8E93] mt-1">Balance: ₺4,250.00</Text>
          </View>
        </View>

        <Calendar
          onDayPress={(day: any) => {
            setSelectedDate(day.dateString);
            handlePresentModalPress();
          }}
          theme={{
            backgroundColor: '#FAF8F5',
            calendarBackground: '#FAF8F5',
            textSectionTitleColor: '#8E8E93',
            selectedDayBackgroundColor: '#556B2F',
            selectedDayTextColor: '#ffffff',
            todayTextColor: '#556B2F',
            dayTextColor: '#11181C',
            textDisabledColor: '#D9D9D9',
            arrowColor: '#556B2F',
            monthTextColor: '#11181C',
            textDayFontWeight: '500',
            textMonthFontWeight: 'bold',
            textDayHeaderFontWeight: '500',
            'stylesheet.calendar.main': {
              week: {
                flexDirection: 'row',
                justifyContent: 'space-around',
                marginTop: 7,
                marginBottom: 7,
              },
            },
            'stylesheet.calendar.header': {
              header: {
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingLeft: 10,
                paddingRight: 10,
                marginTop: 6,
              },
              week: {
                flexDirection: 'row',
                justifyContent: 'space-around',
                marginTop: 7,
              },
            },
          }}
          markedDates={{
            [selectedDate]: { selected: true, disableTouchEvent: true }
          }}
        />
      </View>

      <BottomSheetModal
        ref={bottomSheetModalRef}
        index={0}
        snapPoints={['85%']}
        backdropComponent={renderBackdrop}
        handleIndicatorStyle={{ backgroundColor: '#D9D9D9', width: 40 }}
        backgroundStyle={{ backgroundColor: '#FFFFFF', borderRadius: 32 }}
      >
        <View className="flex-1 px-6 pt-2 pb-8">
          <View className="flex-row justify-between items-center mb-8">
            <Text className="text-2xl font-semibold text-[#11181C]">Log Expense</Text>
            <TouchableOpacity onPress={handleDismissModalPress} className="bg-[#F5F2EC] p-2 rounded-full">
              <X color="#8E8E93" size={20} />
            </TouchableOpacity>
          </View>

          <Text className="text-[#11181C] font-medium mb-2">Amount</Text>
          <View className="bg-[#F5F2EC] rounded-2xl flex-row items-center px-4 py-4 mb-6">
            <Text className="text-2xl font-medium text-[#8E8E93] mr-2">₺</Text>
            <TextInput
              value={amount}
              onChangeText={setAmount}
              placeholder="0.00"
              placeholderTextColor="#D9D9D9"
              keyboardType="decimal-pad"
              className="flex-1 text-2xl font-medium text-[#11181C]"
            />
          </View>

          <Text className="text-[#11181C] font-medium mb-2">Title</Text>
          <View className="bg-[#F5F2EC] rounded-2xl px-4 py-4 mb-6">
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="What was this for?"
              placeholderTextColor="#D9D9D9"
              className="text-base text-[#11181C]"
            />
          </View>

          <Text className="text-[#11181C] font-medium mb-3">Category</Text>
          <View className="flex-row flex-wrap gap-3 mb-8">
            <CategoryChip 
              icon={<Utensils size={16} color={category === 'Dining' ? '#556B2F' : '#11181C'} />} 
              label="Dining" 
              selected={category === 'Dining'} 
              onPress={() => setCategory('Dining')} 
            />
            <CategoryChip 
              icon={<ShoppingBag size={16} color={category === 'Shopping' ? '#556B2F' : '#11181C'} />} 
              label="Shopping" 
              selected={category === 'Shopping'} 
              onPress={() => setCategory('Shopping')} 
            />
            <CategoryChip 
              icon={<Plane size={16} color={category === 'Travel' ? '#556B2F' : '#11181C'} />} 
              label="Travel" 
              selected={category === 'Travel'} 
              onPress={() => setCategory('Travel')} 
            />
            <TouchableOpacity className="bg-[#F5F2EC] px-4 py-3 rounded-full justify-center">
              <Plus size={16} color="#11181C" />
            </TouchableOpacity>
          </View>

          <View className="flex-row justify-between items-center mb-2">
            <Text className="text-[#11181C] font-medium">How much does this spending bother you?</Text>
            <Text className="text-[#556B2F] font-bold">{regretLevel}</Text>
          </View>
          <Slider
            style={{ width: '100%', height: 40 }}
            minimumValue={0}
            maximumValue={10}
            step={1}
            value={regretLevel}
            onValueChange={setRegretLevel}
            minimumTrackTintColor="#E6E3DB"
            maximumTrackTintColor="#E6E3DB"
            thumbTintColor="#556B2F"
          />
          <View className="flex-row justify-between px-1 mb-8">
            <Text className="text-[10px] text-[#8E8E93] tracking-widest uppercase">No Regret</Text>
            <Text className="text-[10px] text-[#B04040] tracking-widest uppercase">High Regret</Text>
          </View>

          <View className="flex-1 justify-end">
            <TouchableOpacity 
              className="bg-[#C6E2A5] py-4 rounded-2xl items-center"
              onPress={handleDismissModalPress}
            >
              <Text className="text-[#11181C] font-medium text-lg">Add Expense</Text>
            </TouchableOpacity>
          </View>

        </View>
      </BottomSheetModal>
    </SafeAreaView>
  );
}

function CategoryChip({ icon, label, selected, onPress }: any) {
  return (
    <TouchableOpacity 
      onPress={onPress}
      className={`flex-row items-center px-4 py-3 rounded-full ${selected ? 'bg-[#D7EED1]' : 'bg-[#F5F2EC]'}`}
    >
      {icon}
      <Text className={`ml-2 font-medium ${selected ? 'text-[#556B2F]' : 'text-[#11181C]'}`}>{label}</Text>
    </TouchableOpacity>
  );
}
