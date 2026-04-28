import React, { useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Bell,
  TrendingUp,
  Clock,
  ShoppingBag,
  Coffee,
  Wallet,
  ChevronRight,
  Lightbulb,
} from 'lucide-react-native';
import { BarChart } from 'react-native-gifted-charts';
import { useStore } from '@/store/useStore';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48 - 12) / 2; // px-6 padding + gap

// ─────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────
const CURRENCY = '₺';

function fmt(amount: number) {
  const sign = amount >= 0 ? '+' : '';
  return `${sign}${CURRENCY}${Math.abs(amount).toFixed(2)}`;
}

function fmtCompact(amount: number) {
  if (Math.abs(amount) >= 1000)
    return `${CURRENCY}${(Math.abs(amount) / 1000).toFixed(1)}k`;
  return `${CURRENCY}${Math.abs(amount).toFixed(0)}`;
}

/** Returns last 7 day labels starting from today */
function last7DayLabels() {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const result = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    result.push(days[d.getDay()]);
  }
  return result;
}

/** Map category id → icon + colors */
function categoryMeta(id: string) {
  const map: Record<string, { icon: any; bg: string; color: string }> = {
    apparel:       { icon: ShoppingBag, bg: '#EAF5E1', color: '#556B2F' },
    makeup:        { icon: ShoppingBag, bg: '#F5EAF5', color: '#8B4F8B' },
    gaming:        { icon: Wallet,      bg: '#EAF0F5', color: '#4F6F8B' },
    taxi:          { icon: Wallet,      bg: '#F5F0EA', color: '#8B6F4F' },
    fastfood:      { icon: Coffee,      bg: '#F5EAEA', color: '#8B4F4F' },
    subscriptions: { icon: Wallet,      bg: '#EAF5F5', color: '#4F8B8B' },
  };
  return map[id] ?? { icon: ShoppingBag, bg: '#F5F2EC', color: '#8E8E93' };
}

// ─────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  sub,
  subColor,
  SubIcon,
}: {
  label: string;
  value: string;
  sub: string;
  subColor: string;
  SubIcon?: any;
}) {
  return (
    <View
      style={{ width: CARD_WIDTH }}
      className="bg-white rounded-3xl p-4 shadow-sm"
    >
      <Text className="text-[#8E8E93] text-xs mb-2">{label}</Text>
      <Text className="text-[#11181C] text-2xl font-bold mb-3">{value}</Text>
      <View className="flex-row items-center gap-x-1">
        {SubIcon && <SubIcon color={subColor} size={13} />}
        <Text style={{ color: subColor }} className="text-xs font-medium">
          {sub}
        </Text>
      </View>
    </View>
  );
}

function ActivityRow({
  title,
  date,
  amount,
  badge,
  badgeColor,
  icon: Icon,
  iconBg,
  iconColor,
}: {
  title: string;
  date: string;
  amount: number;
  badge: string;
  badgeColor: string;
  icon: any;
  iconBg: string;
  iconColor: string;
}) {
  const isIncome = amount >= 0;
  return (
    <View className="flex-row items-center py-3 px-1">
      <View
        style={{ backgroundColor: iconBg }}
        className="w-11 h-11 rounded-2xl items-center justify-center mr-3"
      >
        <Icon color={iconColor} size={20} />
      </View>
      <View className="flex-1">
        <Text className="text-[#11181C] font-medium text-sm">{title}</Text>
        <Text className="text-[#8E8E93] text-xs mt-0.5">{date}</Text>
      </View>
      <View className="items-end">
        <Text
          className={`font-semibold text-sm ${isIncome ? 'text-[#556B2F]' : 'text-[#11181C]'}`}
        >
          {fmt(amount)}
        </Text>
        <Text style={{ color: badgeColor }} className="text-xs mt-0.5">
          {badge}
        </Text>
      </View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────
// Tips (static, rotate by day)
// ─────────────────────────────────────────────────────────────
const TIPS = [
  'Save 20% on recurring subscriptions by auditing them monthly.',
  'Every coffee skipped is 15 minutes of your time back.',
  'High-regret purchases drop when you wait 48 hours before buying.',
  'Batch your errands to cut taxi costs significantly.',
];

// ─────────────────────────────────────────────────────────────
// Main Screen
// ─────────────────────────────────────────────────────────────
export default function HomeScreen() {
  const profile  = useStore((s) => s.profile);
  const expenses = useStore((s) => s.expenses);

  // ── Aggregations ──────────────────────────────────────────
  const totalSpent = useMemo(
    () => expenses.reduce((sum, e) => sum + Math.abs(e.amount), 0),
    [expenses],
  );

  const totalHours = useMemo(
    () => expenses.reduce((sum, e) => sum + (e.hoursCost ?? 0), 0),
    [expenses],
  );

  // Weekly bar chart data — last 7 days
  const barData = useMemo(() => {
    const labels = last7DayLabels();
    const today  = new Date();

    return labels.map((label, i) => {
      const target = new Date();
      target.setDate(today.getDate() - (6 - i));
      const dayStr = target.toISOString().split('T')[0];

      const dayTotal = expenses
        .filter((e) => e.date === dayStr && e.amount < 0)
        .reduce((sum, e) => sum + Math.abs(e.amount), 0);

      return {
        value: dayTotal,
        label,
        frontColor: '#C6E2A5',
        topLabelComponent: () =>
          dayTotal > 0 ? (
            <Text className="text-[8px] text-[#8E8E93] mb-1">
              {fmtCompact(dayTotal)}
            </Text>
          ) : null,
      };
    });
  }, [expenses]);

  const hasBarData = barData.some((b) => b.value > 0);

  // Recent activity — last 5 expenses, newest first
  const recentActivity = useMemo(
    () =>
      [...expenses]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5),
    [expenses],
  );

  // Spending trend vs last week
  const thisWeekTotal = useMemo(() => {
    const now = new Date();
    return expenses
      .filter((e) => {
        const d = new Date(e.date);
        const diff = (now.getTime() - d.getTime()) / 86400000;
        return diff <= 7 && e.amount < 0;
      })
      .reduce((s, e) => s + Math.abs(e.amount), 0);
  }, [expenses]);

  const lastWeekTotal = useMemo(() => {
    const now = new Date();
    return expenses
      .filter((e) => {
        const d = new Date(e.date);
        const diff = (now.getTime() - d.getTime()) / 86400000;
        return diff > 7 && diff <= 14 && e.amount < 0;
      })
      .reduce((s, e) => s + Math.abs(e.amount), 0);
  }, [expenses]);

  const trendPct =
    lastWeekTotal > 0
      ? ((thisWeekTotal - lastWeekTotal) / lastWeekTotal) * 100
      : null;

  const tip = TIPS[new Date().getDate() % TIPS.length];

  // ── Render ────────────────────────────────────────────────
  return (
    <SafeAreaView className="flex-1 bg-[#FAF8F5]">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ────────────────────────────── */}
        <View className="flex-row items-center justify-between px-6 pt-6 pb-4">
          <View className="flex-row items-center gap-x-3">
            <View className="w-10 h-10 rounded-full bg-[#556B2F] items-center justify-center">
              <Text className="text-white font-bold text-base">C</Text>
            </View>
            <Text className="text-[#11181C] text-xl font-bold">Churlie</Text>
          </View>
          <TouchableOpacity className="w-10 h-10 items-center justify-center">
            <Bell color="#11181C" size={22} />
          </TouchableOpacity>
        </View>

        {/* ── Stat Cards ────────────────────────── */}
        <View className="flex-row px-6 gap-x-3 mb-4">
          <StatCard
            label="Total Spent"
            value={
              totalSpent > 0
                ? `${CURRENCY}${totalSpent.toLocaleString('tr-TR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`
                : `${CURRENCY}0`
            }
            sub={
              trendPct !== null
                ? `${trendPct >= 0 ? '+' : ''}${trendPct.toFixed(0)}% vs last week`
                : 'No data yet'
            }
            subColor={trendPct !== null ? (trendPct <= 0 ? '#556B2F' : '#B04040') : '#8E8E93'}
            SubIcon={trendPct !== null ? TrendingUp : undefined}
          />
          <StatCard
            label="Hours Spent"
            value={
              totalHours > 0
                ? `${totalHours.toFixed(1)} hrs`
                : profile?.hourlyWage
                ? '0 hrs'
                : '– hrs'
            }
            sub={
              profile?.hourlyWage
                ? `@ ${CURRENCY}${profile.hourlyWage.toFixed(0)}/hr`
                : 'Set salary first'
            }
            subColor="#556B2F"
            SubIcon={Clock}
          />
        </View>

        {/* ── Spending Trend ────────────────────── */}
        <View className="mx-6 bg-white rounded-3xl p-5 mb-4 shadow-sm">
          <View className="flex-row items-center justify-between mb-1">
            <View>
              <Text className="text-[#11181C] text-lg font-bold">
                Spending Trend
              </Text>
              <Text className="text-[#8E8E93] text-xs">
                This Week vs Last Week
              </Text>
            </View>
            <View className="bg-[#EAF5E1] px-3 py-1.5 rounded-full">
              <Text className="text-[#556B2F] text-xs font-semibold">
                Weekly
              </Text>
            </View>
          </View>

          {hasBarData ? (
            <View className="mt-4 -ml-2">
              <BarChart
                data={barData}
                barWidth={22}
                spacing={14}
                roundedTop
                roundedBottom
                hideRules
                hideYAxisText
                xAxisThickness={0}
                yAxisThickness={0}
                noOfSections={3}
                maxValue={
                  Math.max(...barData.map((b) => b.value)) * 1.3 || 100
                }
                barBorderRadius={6}
                width={width - 80}
                height={100}
                isAnimated
              />
            </View>
          ) : (
            <View className="h-28 items-center justify-center">
              <Text className="text-[#C7C7CC] text-sm">
                Add expenses to see your trend
              </Text>
            </View>
          )}
        </View>

        {/* ── Recent Activity ───────────────────── */}
        <View className="mx-6 mb-4">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-[#11181C] text-lg font-bold">
              Recent Activity
            </Text>
            <TouchableOpacity className="flex-row items-center gap-x-0.5">
              <Text className="text-[#556B2F] text-sm font-medium">
                View All
              </Text>
              <ChevronRight color="#556B2F" size={14} />
            </TouchableOpacity>
          </View>

          <View className="bg-white rounded-3xl px-4 shadow-sm">
            {recentActivity.length === 0 ? (
              <View className="py-10 items-center">
                <Text className="text-[#C7C7CC] text-sm">
                  No transactions yet
                </Text>
                <Text className="text-[#D9D9D9] text-xs mt-1">
                  Add your first expense to get started
                </Text>
              </View>
            ) : (
              recentActivity.map((exp, idx) => {
                const meta = categoryMeta(exp.category);
                const Icon = meta.icon;
                const dateObj = new Date(exp.date);
                const dateStr = dateObj.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                });

                return (
                  <React.Fragment key={exp.id}>
                    <ActivityRow
                      title={exp.title}
                      date={dateStr}
                      amount={exp.amount}
                      badge={exp.category.charAt(0).toUpperCase() + exp.category.slice(1)}
                      badgeColor={meta.color}
                      icon={Icon}
                      iconBg={meta.bg}
                      iconColor={meta.color}
                    />
                    {idx < recentActivity.length - 1 && (
                      <View className="h-px bg-[#F5F2EC] mx-1" />
                    )}
                  </React.Fragment>
                );
              })
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
