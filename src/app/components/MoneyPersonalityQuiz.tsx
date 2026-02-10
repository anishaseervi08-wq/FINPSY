import { useState } from "react";
import { X, CheckCircle } from "lucide-react";

interface Question {
  question: string;
  options: {
    text: string;
    personality: string;
  }[];
}

const personalityQuestions: Question[] = [
  {
    question: "When you receive unexpected money (bonus, gift, tax refund), what do you typically do?",
    options: [
      { text: "Save most or all of it for future goals", personality: "saver" },
      { text: "Invest it to grow wealth", personality: "investor" },
      { text: "Spend it on things I want or need", personality: "spender" },
      { text: "Use it to pay off debts", personality: "debtor" },
    ],
  },
  {
    question: "How do you feel about your monthly budget?",
    options: [
      { text: "I track every expense carefully", personality: "saver" },
      { text: "I allocate funds for investments first", personality: "investor" },
      { text: "I spend what I need and save what's left", personality: "spender" },
      { text: "Most of my money goes to debt payments", personality: "debtor" },
    ],
  },
  {
    question: "What's your approach to shopping?",
    options: [
      { text: "I research thoroughly and buy only necessities", personality: "saver" },
      { text: "I invest in quality items that hold value", personality: "investor" },
      { text: "I enjoy shopping and treating myself", personality: "spender" },
      { text: "I buy what I need but worry about debt", personality: "debtor" },
    ],
  },
  {
    question: "How do you view debt?",
    options: [
      { text: "I avoid it at all costs", personality: "saver" },
      { text: "Good debt can be a tool for wealth building", personality: "investor" },
      { text: "It's okay for things that bring me happiness", personality: "spender" },
      { text: "I'm currently working to eliminate it", personality: "debtor" },
    ],
  },
  {
    question: "What are your financial goals?",
    options: [
      { text: "Build a large emergency fund and savings", personality: "saver" },
      { text: "Grow wealth through smart investments", personality: "investor" },
      { text: "Enjoy life now while being somewhat responsible", personality: "spender" },
      { text: "Become debt-free and financially stable", personality: "debtor" },
    ],
  },
];

const personalityResults = {
  saver: {
    title: "The Saver",
    description: "You're financially cautious and prioritize security. You find comfort in building savings and having a safety net.",
    strengths: [
      "Excellent at building emergency funds",
      "Strong discipline with spending",
      "Financial security-minded",
    ],
    improvements: [
      "Consider investing some savings for growth",
      "Don't be afraid to spend on experiences",
      "Balance saving with enjoying the present",
    ],
  },
  investor: {
    title: "The Investor",
    description: "You're focused on building long-term wealth. You understand the value of making money work for you through strategic investments.",
    strengths: [
      "Long-term wealth-building mindset",
      "Comfortable with calculated risks",
      "Strong understanding of financial growth",
    ],
    improvements: [
      "Maintain adequate emergency savings",
      "Don't over-leverage in investments",
      "Balance investing with present enjoyment",
    ],
  },
  spender: {
    title: "The Spender",
    description: "You believe in enjoying life and aren't afraid to spend on things that bring you joy. You value experiences and quality of life.",
    strengths: [
      "Enjoy life in the present",
      "Not overly stressed about money",
      "Value experiences and relationships",
    ],
    improvements: [
      "Create and stick to a budget",
      "Build an emergency fund",
      "Consider long-term financial goals",
    ],
  },
  debtor: {
    title: "The Debt Manager",
    description: "You're actively working to overcome debt and achieve financial freedom. Your focus is on becoming financially stable.",
    strengths: [
      "Committed to financial improvement",
      "Understanding the impact of debt",
      "Working toward a better future",
    ],
    improvements: [
      "Explore debt payoff strategies (snowball/avalanche)",
      "Avoid taking on new debt",
      "Build small emergency fund while paying debt",
    ],
  },
};

interface MoneyPersonalityQuizProps {
  onClose: () => void;
}

export function MoneyPersonalityQuiz({ onClose }: MoneyPersonalityQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<string | null>(null);

  const handleAnswer = (personality: string) => {
    const newAnswers = [...answers, personality];
    setAnswers(newAnswers);

    if (currentQuestion < personalityQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate result
      const counts: Record<string, number> = {};
      newAnswers.forEach((ans) => {
        counts[ans] = (counts[ans] || 0) + 1;
      });
      const topPersonality = Object.keys(counts).reduce((a, b) =>
        counts[a] > counts[b] ? a : b
      );
      setResult(topPersonality);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  };

  if (result) {
    const personality = personalityResults[result as keyof typeof personalityResults];
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Your Money Personality</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            <div className="text-center">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🎯</span>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">{personality.title}</h3>
              <p className="text-gray-700 text-lg">{personality.description}</p>
            </div>

            <div className="bg-green-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-semibold text-green-900 mb-3 flex items-center gap-2">
                <CheckCircle className="size-5" />
                Your Strengths
              </h4>
              <ul className="space-y-2">
                {personality.strengths.map((strength, index) => (
                  <li key={index} className="text-gray-700 flex items-start gap-2">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-3">Areas for Improvement</h4>
              <ul className="space-y-2">
                {personality.improvements.map((improvement, index) => (
                  <li key={index} className="text-gray-700 flex items-start gap-2">
                    <span className="text-blue-600 mt-1">→</span>
                    <span>{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4 justify-center pt-4">
              <button
                onClick={handleRestart}
                className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
              >
                Retake Quiz
              </button>
              <button
                onClick={onClose}
                className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const question = personalityQuestions[currentQuestion];

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full">
        <div className="bg-white border-b border-gray-200 p-6 flex items-center justify-between rounded-t-2xl">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Money Personality Quiz</h2>
            <p className="text-sm text-gray-500 mt-1">
              Question {currentQuestion + 1} of {personalityQuestions.length}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Progress bar */}
          <div className="bg-gray-200 rounded-full h-2">
            <div
              className="bg-purple-600 h-2 rounded-full transition-all duration-300"
              style={{
                width: `${((currentQuestion + 1) / personalityQuestions.length) * 100}%`,
              }}
            />
          </div>

          {/* Question */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">{question.question}</h3>

            <div className="space-y-3">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option.personality)}
                  className="w-full text-left p-4 rounded-lg border-2 border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all"
                >
                  <span className="text-gray-900">{option.text}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
