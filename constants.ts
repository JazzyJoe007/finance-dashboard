
import { AppState, Category, TransactionType } from './types';

export const INITIAL_STATE: AppState = {
  user: {
    name: "Joseph Rajesh",
    email: "josephrajesh007@live.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Joseph"
  },
  preferences: {
    goals: ['Debt Reduction', 'Aggressive Investing'],
    riskTolerance: 'Medium'
  },
  dataSources: [
    {
      id: "src_samsung",
      type: "SMS_ANDROID",
      name: "Samsung M32 5G",
      detail: "Samsung Messages (SMS Parser)",
      status: "CONNECTED",
      lastSync: "Just now"
    },
    {
      id: "src_outlook",
      type: "EMAIL_MICROSOFT",
      name: "Microsoft Outlook",
      detail: "josephrajesh007@live.com",
      status: "CONNECTED",
      lastSync: "15 mins ago"
    }
  ],
  syncLogs: [
    { id: 'log_1', time: '10:42 AM', source: 'Samsung SMS', message: 'Detected ₹450 debit via HDFC Bank SMS', status: 'SUCCESS' },
    { id: 'log_2', time: '09:15 AM', source: 'Outlook', message: 'Parsed Zerodha Contract Note', status: 'SUCCESS' },
    { id: 'log_3', time: 'Yesterday', source: 'Samsung SMS', message: 'Detected ₹32,500 debit via Kotak Bank SMS', status: 'SUCCESS' },
    { id: 'log_4', time: 'Yesterday', source: 'Outlook', message: 'Synced AMEX Gold Statement', status: 'SUCCESS' }
  ],
  savingsAccounts: [
    {
      id: "sav_hdfc",
      name: "Savings Max Account",
      bank: "HDFC Bank",
      balance: 245000.00,
      apy: 3.5,
      history: [
        { date: '2023-09-01', balance: 180000 },
        { date: '2023-10-01', balance: 210000 },
        { date: '2023-11-01', balance: 205000 },
        { date: '2023-12-01', balance: 230000 },
        { date: '2024-01-01', balance: 245000 },
      ]
    },
    {
      id: "sav_sbi",
      name: "Savings Plus",
      bank: "SBI Bank",
      balance: 115000.50,
      apy: 2.70,
      history: [
        { date: '2023-09-01', balance: 90000 },
        { date: '2023-10-01', balance: 95000 },
        { date: '2023-11-01', balance: 100000 },
        { date: '2023-12-01', balance: 110000 },
        { date: '2024-01-01', balance: 115000 },
      ]
    }
  ],
  creditCards: [
    {
      id: "cc_amex",
      name: "Gold Card",
      bank: "American Express",
      last4: "1005",
      balance: 45000.00,
      limit: 500000,
      dueDate: "2024-02-20",
      apr: 42.0,
      provider: "Amex",
      color: "bg-yellow-600"
    },
    {
      id: "cc_hdfc",
      name: "Regalia",
      bank: "HDFC Bank",
      last4: "4242",
      balance: 22500.00,
      limit: 800000,
      dueDate: "2024-02-15",
      apr: 36.0,
      provider: "Visa",
      color: "bg-blue-800"
    },
    {
      id: "cc_sbi",
      name: "Elite",
      bank: "SBI Card",
      last4: "9876",
      balance: 12400.00,
      limit: 400000,
      dueDate: "2024-02-18",
      apr: 40.0,
      provider: "Mastercard",
      color: "bg-sky-700"
    },
    {
      id: "cc_yes",
      name: "Finbooster",
      bank: "YES Bank",
      last4: "3321",
      balance: 5600.00,
      limit: 200000,
      dueDate: "2024-02-22",
      apr: 38.0,
      provider: "Visa",
      color: "bg-red-700"
    },
    {
      id: "cc_axis",
      name: "Rewards",
      bank: "Axis Bank",
      last4: "7765",
      balance: 8900.00,
      limit: 300000,
      dueDate: "2024-02-25",
      apr: 41.0,
      provider: "Visa",
      color: "bg-pink-700"
    },
    {
      id: "cc_hsbc",
      name: "Platinum",
      bank: "HSBC",
      last4: "1122",
      balance: 0.00,
      limit: 350000,
      dueDate: "2024-02-10",
      apr: 35.0,
      provider: "Visa",
      color: "bg-slate-500"
    },
    {
      id: "cc_one",
      name: "One Card Metal",
      bank: "FPL/Federal",
      last4: "8888",
      balance: 15300.00,
      limit: 250000,
      dueDate: "2024-02-12",
      apr: 30.0,
      provider: "Visa",
      color: "bg-slate-800"
    },
    {
      id: "cc_csb",
      name: "Edge",
      bank: "CSB Bank",
      last4: "4455",
      balance: 2100.00,
      limit: 100000,
      dueDate: "2024-02-28",
      apr: 39.0,
      provider: "Rupay",
      color: "bg-orange-600"
    }
  ],
  loans: [
    {
      id: "ln_kotak",
      name: "Personal Loan",
      bank: "Kotak Mahindra Bank",
      totalAmount: 1530000,
      remainingAmount: 1485000, // Assuming some paid
      interestRate: 9.95,
      monthlyPayment: 32500, // Approx EMI
      nextPaymentDate: "2024-02-05",
      type: "Personal"
    }
  ],
  investments: [
    {
      id: "inv_z01",
      ticker: "RELIANCE",
      name: "Reliance Industries",
      shares: 50,
      currentPrice: 2850.00,
      costBasis: 2400.00,
      type: "Stock",
      platform: "Zerodha Kite"
    },
    {
      id: "inv_z02",
      ticker: "TCS",
      name: "Tata Consultancy Svcs",
      shares: 25,
      currentPrice: 3900.00,
      costBasis: 3500.00,
      type: "Stock",
      platform: "Zerodha Kite"
    },
    {
      id: "inv_z03",
      ticker: "INFY",
      name: "Infosys Ltd",
      shares: 40,
      currentPrice: 1650.00,
      costBasis: 1400.00,
      type: "Stock",
      platform: "Zerodha Kite"
    },
    {
      id: "inv_w01",
      ticker: "UGRO",
      name: "Ugro Capital Bond",
      shares: 100,
      currentPrice: 1005.00,
      costBasis: 1000.00,
      type: "Bond",
      platform: "Wint Wealth"
    },
    {
      id: "inv_w02",
      ticker: "NAVI",
      name: "Navi Finserv Bond",
      shares: 50,
      currentPrice: 1020.00,
      costBasis: 1000.00,
      type: "Bond",
      platform: "Wint Wealth"
    }
  ],
  recentTransactions: [
    {
      id: "tx_001",
      date: "2024-01-31",
      description: "Salary Credit",
      amount: 118000.00,
      type: TransactionType.INCOME,
      category: Category.SALARY,
      source: 'SMS'
    },
    {
      id: "tx_002",
      date: "2024-01-28",
      description: "Swiggy",
      amount: 450.00,
      type: TransactionType.EXPENSE,
      category: Category.FOOD,
      source: 'SMS'
    },
    {
      id: "tx_003",
      date: "2024-01-27",
      description: "Uber Trip",
      amount: 320.00,
      type: TransactionType.EXPENSE,
      category: Category.TRANSPORT,
      source: 'SMS'
    },
    {
      id: "tx_004",
      date: "2024-01-25",
      description: "Netflix Subscription",
      amount: 649.00,
      type: TransactionType.EXPENSE,
      category: Category.ENTERTAINMENT,
      source: 'EMAIL'
    },
    {
      id: "tx_005",
      date: "2024-01-22",
      description: "Kotak Loan EMI",
      amount: 32500.00,
      type: TransactionType.EXPENSE,
      category: Category.LOAN,
      source: 'SMS'
    }
  ]
};

export const MOCK_PREDICTION_DATA = {
    predictedTotalExpense: 65000,
    predictedSavings: 53000,
    riskScore: 35,
    categories: [
        { name: 'Loan EMI', amount: 32500 },
        { name: 'Housing', amount: 15000 },
        { name: 'Food', amount: 8000 },
        { name: 'Transport', amount: 5000 },
        { name: 'Shopping', amount: 4500 }
    ],
    insights: [
        "Your loan EMI takes up ~27% of your monthly income.",
        "Credit card utilization is well managed across most cards.",
        "Investment portfolio is heavy on large-cap stocks."
    ],
    actionableTips: [
        "Consider prepaying the Kotak loan if you have surplus to reduce interest burden.",
        "Consolidate spending on HDFC Regalia to maximize reward points."
    ]
}
