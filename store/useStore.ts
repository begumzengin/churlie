import { create } from 'zustand';

// ─────────────────────────────────────────
// Types
// ─────────────────────────────────────────

/**
 * A single transaction.
 * amount: negative = expense, positive = income
 * date:   ISO date string "YYYY-MM-DD"
 */
export interface Expense {
  id: string;
  amount: number;      // negative for expenses
  title: string;
  category: string;    // matches category id in onboarding
  regretLevel: number; // 0-10
  date: string;        // 'YYYY-MM-DD'
  hoursCost: number;   // amount / hourlyWage
}

export interface UserProfile {
  name: string;
  currency: string;
  monthlyIncome: number;
  weeklyWorkHours: number;
  hourlyWage: number;
  focusCategories: Array<{ id: string; regret: number }>;
}

interface AppState {
  profile: UserProfile | null;
  expenses: Expense[];
  setProfile: (profile: UserProfile) => void;
  setExpenses: (expenses: Expense[]) => void;
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  clearAll: () => void;
}

// ─────────────────────────────────────────
// Store
// ─────────────────────────────────────────
export const useStore = create<AppState>((set) => ({
  profile: null,
  expenses: [],

  setProfile: (profile) => set({ profile }),

  setExpenses: (expenses) => set({ expenses }),

  addExpense: (expense) =>
    set((state) => ({
      expenses: [
        ...state.expenses,
        { ...expense, id: Math.random().toString(36).substring(7) },
      ],
    })),

  clearAll: () => set({ profile: null, expenses: [] }),
}));
