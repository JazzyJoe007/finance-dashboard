
export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE'
}

export enum Category {
  FOOD = 'Food & Dining',
  TRANSPORT = 'Transportation',
  UTILITIES = 'Utilities',
  ENTERTAINMENT = 'Entertainment',
  SHOPPING = 'Shopping',
  HEALTH = 'Health',
  SALARY = 'Salary',
  INVESTMENT = 'Investment Return',
  LOAN = 'Loan Repayment'
}

export type FinancialGoal = 'Debt Reduction' | 'Home Savings' | 'Aggressive Investing' | 'Retirement' | 'Emergency Fund' | 'Luxury Travel';

export interface UserPreferences {
  goals: FinancialGoal[];
  riskTolerance: 'Low' | 'Medium' | 'High';
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: Category;
  source?: 'SMS' | 'EMAIL' | 'MANUAL'; // Track where the data came from
}

export interface CreditCard {
  id: string;
  name: string;
  last4: string;
  balance: number;
  limit: number;
  dueDate: string;
  apr: number;
  provider: string; // e.g., Visa, Mastercard, Rupay
  color: string;
  bank: string;
}

export interface Loan {
  id: string;
  name: string;
  bank: string;
  totalAmount: number;
  remainingAmount: number;
  interestRate: number; // Annual
  monthlyPayment: number;
  nextPaymentDate: string;
  type: 'Personal' | 'Home' | 'Auto';
}

export interface Investment {
  id: string;
  ticker: string;
  name: string;
  shares: number; // or units
  currentPrice: number;
  costBasis: number;
  type: 'Stock' | 'ETF' | 'Crypto' | 'Bond' | 'Mutual Fund';
  platform: string; // e.g., Zerodha, Wint Wealth
}

export interface SavingsAccount {
  id: string;
  name: string;
  bank: string;
  balance: number;
  apy: number;
  history: { date: string; balance: number }[];
}

export interface DataSource {
  id: string;
  type: 'SMS_ANDROID' | 'EMAIL_MICROSOFT';
  name: string;
  detail: string;
  status: 'CONNECTED' | 'DISCONNECTED' | 'SYNCING';
  lastSync: string;
  icon?: string;
}

export interface SyncLog {
  id: string;
  time: string;
  source: string;
  message: string;
  status: 'SUCCESS' | 'FAILED';
}

export interface AppState {
  user: {
    name: string;
    email: string;
    avatar: string;
  };
  preferences: UserPreferences;
  savingsAccounts: SavingsAccount[];
  creditCards: CreditCard[];
  loans: Loan[];
  investments: Investment[];
  recentTransactions: Transaction[];
  dataSources: DataSource[];
  syncLogs: SyncLog[];
}

// AI Prediction Response Types
export interface PredictionData {
  predictedTotalExpense: number;
  predictedSavings: number;
  riskScore: number; // 0-100
  categories: { name: string; amount: number }[];
  insights: string[];
  actionableTips: string[];
}
