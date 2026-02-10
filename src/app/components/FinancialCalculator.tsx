import { useState } from "react";
import { Calculator, TrendingUp } from "lucide-react";

export function FinancialCalculator() {
  const [monthlyIncome, setMonthlyIncome] = useState<string>("5000");
  const [monthlyExpenses, setMonthlyExpenses] = useState<string>("3500");
  const [savingsGoal, setSavingsGoal] = useState<string>("20000");

  const income = parseFloat(monthlyIncome) || 0;
  const expenses = parseFloat(monthlyExpenses) || 0;
  const goal = parseFloat(savingsGoal) || 0;
  
  const monthlySavings = income - expenses;
  const savingsRate = income > 0 ? (monthlySavings / income) * 100 : 0;
  const monthsToGoal = monthlySavings > 0 ? goal / monthlySavings : 0;

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6">
        <div className="flex items-center gap-3 text-white">
          <Calculator className="size-8" />
          <div>
            <h2 className="text-2xl font-bold">Savings Calculator</h2>
            <p className="text-blue-100">Plan your financial future</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Monthly Income
            </label>
            <input
              type="number"
              value={monthlyIncome}
              onChange={(e) => setMonthlyIncome(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="5000"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Monthly Expenses
            </label>
            <input
              type="number"
              value={monthlyExpenses}
              onChange={(e) => setMonthlyExpenses(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="3500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Savings Goal
            </label>
            <input
              type="number"
              value={savingsGoal}
              onChange={(e) => setSavingsGoal(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="20000"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <p className="text-sm text-green-700 font-semibold mb-1">Monthly Savings</p>
            <p className="text-2xl font-bold text-green-900">${monthlySavings.toFixed(2)}</p>
          </div>

          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <p className="text-sm text-blue-700 font-semibold mb-1">Savings Rate</p>
            <p className="text-2xl font-bold text-blue-900">{savingsRate.toFixed(1)}%</p>
          </div>

          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <p className="text-sm text-purple-700 font-semibold mb-1">Months to Goal</p>
            <p className="text-2xl font-bold text-purple-900">
              {monthsToGoal > 0 && monthsToGoal < 1000 ? monthsToGoal.toFixed(1) : "—"}
            </p>
          </div>
        </div>

        {savingsRate >= 20 && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex gap-3">
            <TrendingUp className="size-5 text-green-600 flex-shrink-0" />
            <div>
              <p className="font-semibold text-green-900">Excellent savings rate!</p>
              <p className="text-sm text-green-700">You're saving {savingsRate.toFixed(1)}% of your income. Keep up the great work!</p>
            </div>
          </div>
        )}

        {monthlySavings < 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="font-semibold text-red-900">Your expenses exceed your income</p>
            <p className="text-sm text-red-700">Consider reviewing your budget to reduce expenses or find ways to increase income.</p>
          </div>
        )}
      </div>
    </div>
  );
}
