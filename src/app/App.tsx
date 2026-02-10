import { useState } from "react";
import { Header } from "./components/Header";
import { TopicCard } from "./components/TopicCard";
import { TopicDetail } from "./components/TopicDetail";
import { MoneyPersonalityQuiz } from "./components/MoneyPersonalityQuiz";
import { ExpenseTracker } from "./components/ExpenseTracker";
import {
  Wallet,
  Brain,
  TrendingUp,
  CreditCard,
  Award,
  Receipt,
  Globe,
  BookOpen,
  ExternalLink,
} from "lucide-react";

interface TopicContent {
  overview: string;
  keyPoints: string[];
  tips: string[];
}

interface Topic {
  id: string;
  icon: typeof Wallet;
  title: string;
  description: string;
  color: string;
  content?: TopicContent;
}

const topics: Topic[] = [
  {
    id: "budgeting",
    icon: Wallet,
    title: "Budgeting Basics",
    description: "Learn how to create and maintain a budget that works for your lifestyle",
    color: "bg-blue-600",
    content: {
      overview:
        "Budgeting is the foundation of financial wellness. It helps you understand where your money goes and ensures you're spending within your means while working towards your financial goals.",
      keyPoints: [
        "Track all income sources and expenses for at least one month",
        "Use the 50/30/20 rule: 50% needs, 30% wants, 20% savings",
        "Review and adjust your budget monthly",
        "Use budgeting apps or spreadsheets to stay organized",
        "Plan for irregular expenses like insurance or car maintenance",
      ],
      tips: [
        "Start small - even tracking just one week can provide valuable insights",
        "Automate savings transfers to make budgeting easier",
        "Build an emergency fund of 3-6 months of expenses",
      ],
    },
  },
  {
    id: "personality",
    icon: Brain,
    title: "Money Personality Quiz",
    description: "Discover your unique money personality and spending habits",
    color: "bg-purple-600",
  },
  {
    id: "market",
    icon: TrendingUp,
    title: "Market Strategies",
    description: "Basic knowledge about market investment strategies",
    color: "bg-green-600",
    content: {
      overview:
        "Understanding market strategies helps you make informed investment decisions. Whether you're a beginner or experienced investor, knowing different approaches can help you build a solid investment portfolio.",
      keyPoints: [
        "Value Investing: Buy undervalued stocks and hold long-term",
        "Growth Investing: Focus on companies with strong growth potential",
        "Index Fund Investing: Low-cost way to diversify across the market",
        "Dollar-Cost Averaging: Invest fixed amounts regularly to reduce timing risk",
        "Dividend Investing: Focus on stocks that pay regular dividends",
      ],
      tips: [
        "Start with low-cost index funds if you're a beginner",
        "Diversify across different sectors and asset classes",
        "Never invest money you can't afford to lose",
      ],
    },
  },
  {
    id: "language",
    icon: Globe,
    title: "Language Options",
    description: "Learn finance in your preferred language (English, Hindi, Spanish)",
    color: "bg-indigo-600",
    content: {
      overview:
        "finpsy supports multiple languages to make financial education accessible to everyone. Learn financial concepts in the language you're most comfortable with.",
      keyPoints: [
        "Available in English, Hindi (हिंदी), and Spanish (Español)",
        "All educational content translated by financial experts",
        "Switch languages anytime from the header menu",
        "Regional examples and context for better understanding",
      ],
      tips: [
        "Use the language selector in the top navigation",
        "Financial terms are explained in simple language",
        "Share resources with family members in their preferred language",
      ],
    },
  },
  {
    id: "debt",
    icon: CreditCard,
    title: "Debt Management",
    description: "Strategies for managing and eliminating debt effectively",
    color: "bg-red-600",
    content: {
      overview:
        "Managing debt is crucial for financial health. While some debt (like mortgages) can be beneficial, high-interest debt can seriously hinder your financial progress.",
      keyPoints: [
        "List all debts with interest rates and minimum payments",
        "Choose either avalanche (highest interest first) or snowball (smallest balance first) method",
        "Pay more than the minimum whenever possible",
        "Avoid taking on new debt while paying off existing debt",
        "Consider balance transfers or consolidation for high-interest debt",
      ],
      tips: [
        "Negotiate with creditors for lower interest rates",
        "Use windfalls to make extra debt payments",
        "Cut up credit cards if you struggle with overspending",
      ],
    },
  },
  {
    id: "credit",
    icon: Award,
    title: "Credit Scores",
    description: "Build and maintain a healthy credit score",
    color: "bg-orange-600",
    content: {
      overview:
        "Your credit score affects your ability to borrow money and the interest rates you'll pay. Understanding how it works helps you maintain a strong credit profile.",
      keyPoints: [
        "Payment history is the most important factor (35%)",
        "Keep credit utilization below 30% of available credit",
        "Length of credit history matters - keep old accounts open",
        "Avoid opening too many new accounts at once",
        "Check your credit report annually for errors",
      ],
      tips: [
        "Set up automatic payments to never miss a due date",
        "Become an authorized user on a family member's good credit account",
        "Use credit cards responsibly and pay in full each month",
      ],
    },
  },
  {
    id: "expense",
    icon: Receipt,
    title: "Expense Tracker",
    description: "Track your daily expenses and analyze spending patterns",
    color: "bg-teal-600",
  },
];

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [showPersonalityQuiz, setShowPersonalityQuiz] = useState(false);
  const [showExpenseTracker, setShowExpenseTracker] = useState(false);

  const handleTopicClick = (topic: Topic) => {
    if (topic.id === "personality") {
      setShowPersonalityQuiz(true);
    } else if (topic.id === "expense") {
      setShowExpenseTracker(true);
    } else if (topic.content) {
      setSelectedTopic(topic);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Master Your Financial Future</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
            finpsy combines financial education with psychological insights to help you make smarter
            money decisions and build lasting wealth.
          </p>
          <a
            href="#topics"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            Start Learning
          </a>
        </div>
      </section>

      {/* Topics Section */}
      <section id="topics" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Financial Education Topics</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore essential financial concepts to build a strong foundation for your financial
              future
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.map((topic) => (
              <TopicCard
                key={topic.id}
                icon={topic.icon}
                title={topic.title}
                description={topic.description}
                color={topic.color}
                onClick={() => handleTopicClick(topic)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Additional Resources</h2>
            <p className="text-gray-600">Continue your financial education journey</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <a
              href="https://www.investopedia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <BookOpen className="size-8 text-blue-600" />
                <ExternalLink className="size-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Investopedia</h3>
              <p className="text-sm text-gray-600">
                Comprehensive financial and investing dictionary and guides
              </p>
            </a>

            <a
              href="https://www.khanacademy.org/economics-finance-domain"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <BookOpen className="size-8 text-green-600" />
                <ExternalLink className="size-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Khan Academy</h3>
              <p className="text-sm text-gray-600">
                Free courses on finance, economics, and personal finance
              </p>
            </a>

            <a
              href="https://www.myfico.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <BookOpen className="size-8 text-purple-600" />
                <ExternalLink className="size-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">myFICO</h3>
              <p className="text-sm text-gray-600">
                Learn about credit scores and how to improve yours
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2026 finpsy. Educational content for informational purposes only.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Always consult with a qualified financial advisor for personalized advice.
          </p>
        </div>
      </footer>

      {/* Topic Detail Modal */}
      {selectedTopic && selectedTopic.content && (
        <TopicDetail
          title={selectedTopic.title}
          content={selectedTopic.content}
          onClose={() => setSelectedTopic(null)}
        />
      )}

      {/* Money Personality Quiz Modal */}
      {showPersonalityQuiz && (
        <MoneyPersonalityQuiz onClose={() => setShowPersonalityQuiz(false)} />
      )}

      {/* Expense Tracker Modal */}
      {showExpenseTracker && (
        <ExpenseTracker onClose={() => setShowExpenseTracker(false)} />
      )}
    </div>
  );
}
