import { GoogleGenAI, Type } from "@google/genai";
import { AppState, PredictionData } from "../types";

const GEMINI_API_KEY = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export const generateFinancialPredictions = async (appState: AppState): Promise<PredictionData | null> => {
  if (!GEMINI_API_KEY) {
    console.warn("No API Key provided for Gemini.");
    return null;
  }

  // Construct a prompt context from the app state
  const context = JSON.stringify({
    savingsAccounts: appState.savingsAccounts,
    creditCards: appState.creditCards,
    loans: appState.loans,
    investments: appState.investments,
    recentTransactions: appState.recentTransactions.slice(0, 15),
    preferences: appState.preferences
  });

  const prompt = `
    Analyze the following personal financial data for an Indian user (currency INR).
    
    User Profile & Goals:
    - Monthly Salary: ₹1,18,000
    - Financial Goals: ${appState.preferences.goals.join(', ')}
    - Risk Tolerance: ${appState.preferences.riskTolerance}
    
    Context:
    - Multiple Savings Accounts and Credit Cards
    - Personal Loan at 9.95% reducing interest
    - Stock & Bond Investment Portfolio
    
    Task:
    Provide a deeply personalized financial prediction and strategy.
    1. Predict next month's total expenses and potential savings based on recent transactions and fixed obligations (EMI).
    2. Calculate a financial risk score (0-100) based on debt-to-income ratio, credit utilization, and savings buffer.
    3. Generate specific insights that align with the user's goals (${appState.preferences.goals.join(', ')}).
    4. Provide actionable, high-impact tips to help them achieve their specific goals faster (e.g., specific debt snowball advice if 'Debt Reduction' is a goal, or asset allocation tweaks if 'Aggressive Investing' is a goal).
    
    Data: ${context}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 32768 },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            predictedTotalExpense: { type: Type.NUMBER },
            predictedSavings: { type: Type.NUMBER },
            riskScore: { type: Type.NUMBER, description: "0 to 100, where 100 is extreme financial danger" },
            categories: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  amount: { type: Type.NUMBER }
                }
              }
            },
            insights: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            actionableTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as PredictionData;
    }
    return null;

  } catch (error) {
    console.error("Gemini prediction failed:", error);
    return null;
  }
};