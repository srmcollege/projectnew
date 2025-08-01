import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  CreditCard, 
  PiggyBank,
  Target,
  ArrowUpRight,
  ArrowDownLeft
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const accounts = [
    { name: 'Checking Account', balance: 1032450.32, change: 2.5, type: 'checking' },
    { name: 'Savings Account', balance: 3752089.45, change: -1.2, type: 'savings' },
    { name: 'Investment Account', balance: 6548745.89, change: 8.7, type: 'investment' },
  ];

  const recentTransactions = [
    { id: 1, type: 'income', amount: 207500.00, description: 'Salary Deposit', date: '2024-01-15', category: 'Income' },
    { id: 2, type: 'expense', amount: -3765.32, description: 'Grocery Store', date: '2024-01-14', category: 'Food' },
    { id: 3, type: 'expense', amount: -9960.00, description: 'Electric Bill', date: '2024-01-13', category: 'Utilities' },
    { id: 4, type: 'income', amount: 99600.00, description: 'Freelance Payment', date: '2024-01-12', category: 'Income' },
  ];

  const budgetCategories = [
    { name: 'Food & Dining', spent: 28220, budget: 41500, color: 'bg-blue-500' },
    { name: 'Transportation', spent: 14940, budget: 24900, color: 'bg-green-500' },
    { name: 'Entertainment', spent: 7885, budget: 16600, color: 'bg-purple-500' },
    { name: 'Utilities', spent: 23240, budget: 29050, color: 'bg-orange-500' },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Good morning, Rajesh!</h2>
            <p className="text-blue-100">Here's your financial overview for today</p>
          </div>
          <div className="text-right">
            <p className="text-blue-100 text-sm">Total Balance</p>
            <p className="text-3xl font-bold">{formatCurrency(totalBalance)}</p>
          </div>
        </div>
      </div>

      {/* Account Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {accounts.map((account, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${
                  account.type === 'checking' ? 'bg-blue-100 text-blue-600' :
                  account.type === 'savings' ? 'bg-green-100 text-green-600' :
                  'bg-purple-100 text-purple-600'
                }`}>
                  {account.type === 'checking' ? <CreditCard className="w-5 h-5" /> :
                   account.type === 'savings' ? <PiggyBank className="w-5 h-5" /> :
                   <TrendingUp className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{account.name}</h3>
                  <p className="text-sm text-gray-500">****{Math.floor(Math.random() * 10000).toString().padStart(4, '0')}</p>
                </div>
              </div>
              <div className={`flex items-center space-x-1 ${account.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {account.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                <span className="text-sm font-medium">{Math.abs(account.change)}%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {formatCurrency(account.balance)}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions & Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center space-x-3 p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
              <ArrowUpRight className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">Send Money</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
              <ArrowDownLeft className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-900">Request Money</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
              <CreditCard className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-purple-900">Pay Bills</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-3 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors">
              <Target className="w-5 h-5 text-orange-600" />
              <span className="font-medium text-orange-900">Set Goals</span>
            </button>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
            <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">View All</button>
          </div>
          <div className="space-y-4">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-full ${
                    transaction.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                  }`}>
                    {transaction.type === 'income' ? 
                      <ArrowDownLeft className="w-4 h-4" /> : 
                      <ArrowUpRight className="w-4 h-4" />
                    }
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{transaction.description}</p>
                    <p className="text-sm text-gray-500">{transaction.date} • {transaction.category}</p>
                  </div>
                </div>
                <div className={`font-semibold ${
                  transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {transaction.type === 'income' ? '+' : ''}{formatCurrency(Math.abs(transaction.amount))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Budget Overview */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Budget Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {budgetCategories.map((category, index) => {
            const percentage = (category.spent / category.budget) * 100;
            return (
              <div key={index} className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">{category.name}</span>
                  <span className="text-sm text-gray-500">{percentage.toFixed(0)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${category.color}`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  ></div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{formatCurrency(category.spent)}</span>
                  <span className="text-gray-500">of {formatCurrency(category.budget)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;