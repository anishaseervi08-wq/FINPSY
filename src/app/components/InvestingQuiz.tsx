import { useState } from "react";
import { X, CheckCircle, XCircle, Trophy, RotateCcw } from "lucide-react";

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const quizQuestions: Question[] = [
  {
    question: "What is compound interest?",
    options: [
      "Interest that is paid only on the principal amount",
      "Interest calculated on the initial principal and accumulated interest",
      "A type of bank fee",
      "Interest that decreases over time",
    ],
    correctAnswer: 1,
    explanation:
      "Compound interest is interest calculated on the initial principal plus all accumulated interest from previous periods. It's often called 'interest on interest' and is key to long-term wealth building.",
  },
  {
    question: "What does diversification mean in investing?",
    options: [
      "Investing all your money in one stock",
      "Only investing in bonds",
      "Spreading investments across different assets to reduce risk",
      "Investing only in your home country",
    ],
    correctAnswer: 2,
    explanation:
      "Diversification means spreading your investments across different asset types, sectors, and geographic regions to reduce risk. It's based on the principle of not putting all your eggs in one basket.",
  },
  {
    question: "What is an index fund?",
    options: [
      "A fund managed by a professional who picks individual stocks",
      "A fund that tracks a market index like the S&P 500",
      "A high-risk investment strategy",
      "A type of savings account",
    ],
    correctAnswer: 1,
    explanation:
      "An index fund is a type of mutual fund or ETF that tracks a specific market index, like the S&P 500. They typically have lower fees than actively managed funds and provide broad market exposure.",
  },
  {
    question: "When is the best time to start investing?",
    options: [
      "When you're retired",
      "When you have $10,000 saved",
      "As early as possible, even with small amounts",
      "Only when the market is doing well",
    ],
    correctAnswer: 2,
    explanation:
      "The best time to start investing is as early as possible, even with small amounts. Time in the market is more important than timing the market, and compound interest works best over long periods.",
  },
  {
    question: "What is dollar-cost averaging?",
    options: [
      "Investing a fixed amount regularly regardless of market conditions",
      "Only buying stocks when prices are low",
      "Selling all investments when the market drops",
      "Investing all your money at once",
    ],
    correctAnswer: 0,
    explanation:
      "Dollar-cost averaging is the practice of investing a fixed amount of money at regular intervals, regardless of market conditions. This strategy helps reduce the impact of market volatility and removes emotion from investing decisions.",
  },
  {
    question: "What is your risk tolerance?",
    options: [
      "How much money you can afford to lose",
      "Your ability and willingness to endure market volatility",
      "The fees you're willing to pay",
      "How often you check your portfolio",
    ],
    correctAnswer: 1,
    explanation:
      "Risk tolerance refers to your ability and psychological willingness to endure investment losses and market volatility. It's influenced by your financial situation, investment timeline, and emotional comfort with uncertainty.",
  },
  {
    question: "What is the main advantage of a 401(k) employer match?",
    options: [
      "Lower taxes",
      "Free money from your employer",
      "Higher interest rates",
      "No investment fees",
    ],
    correctAnswer: 1,
    explanation:
      "An employer 401(k) match is essentially free money. If your employer matches your contributions up to a certain percentage, not contributing enough to get the full match is leaving money on the table. This is often described as an immediate 100% return on investment.",
  },
  {
    question: "What does it mean to 'time the market'?",
    options: [
      "Investing consistently over time",
      "Trying to predict market highs and lows to buy and sell",
      "Setting a timer for when to check investments",
      "Investing for a specific time period",
    ],
    correctAnswer: 1,
    explanation:
      "Timing the market means trying to predict when the market will rise or fall to buy low and sell high. Studies show this is extremely difficult even for professionals, and most investors are better served by consistent, long-term investing strategies.",
  },
];

interface InvestingQuizProps {
  onClose: () => void;
}

export function InvestingQuiz({ onClose }: InvestingQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const handleAnswerSelect = (answerIndex: number) => {
    if (showExplanation) return;
    
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
    
    if (answerIndex === quizQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setIsComplete(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setIsComplete(false);
  };

  const getScoreMessage = () => {
    const percentage = (score / quizQuestions.length) * 100;
    if (percentage >= 80) return "Excellent! You have a strong understanding of investing basics.";
    if (percentage >= 60) return "Good job! You have a solid foundation in investing concepts.";
    if (percentage >= 40) return "Not bad! Keep learning to improve your investing knowledge.";
    return "Keep studying! Understanding these basics will help you make better investment decisions.";
  };

  if (isComplete) {
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-2xl w-full p-8">
          <div className="text-center">
            <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trophy className="size-10 text-white" />
            </div>
            
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Quiz Complete!</h2>
            
            <div className="bg-purple-50 rounded-xl p-6 mb-6">
              <p className="text-5xl font-bold text-purple-600 mb-2">
                {score}/{quizQuestions.length}
              </p>
              <p className="text-gray-700">{getScoreMessage()}</p>
            </div>

            <div className="flex gap-4 justify-center">
              <button
                onClick={handleRestart}
                className="flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
              >
                <RotateCcw className="size-5" />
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

  const question = quizQuestions[currentQuestion];
  const isCorrect = selectedAnswer === question.correctAnswer;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Investing 101 Quiz</h2>
            <p className="text-sm text-gray-500 mt-1">
              Question {currentQuestion + 1} of {quizQuestions.length}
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
              style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
            />
          </div>

          {/* Question */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">{question.question}</h3>

            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrectAnswer = index === question.correctAnswer;
                
                let buttonClasses = "w-full text-left p-4 rounded-lg border-2 transition-all ";
                
                if (!showExplanation) {
                  buttonClasses += "border-gray-200 hover:border-purple-300 hover:bg-purple-50";
                } else if (isCorrectAnswer) {
                  buttonClasses += "border-green-500 bg-green-50";
                } else if (isSelected && !isCorrect) {
                  buttonClasses += "border-red-500 bg-red-50";
                } else {
                  buttonClasses += "border-gray-200 bg-gray-50";
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showExplanation}
                    className={buttonClasses}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-gray-900">{option}</span>
                      {showExplanation && isCorrectAnswer && (
                        <CheckCircle className="size-5 text-green-600 flex-shrink-0" />
                      )}
                      {showExplanation && isSelected && !isCorrect && (
                        <XCircle className="size-5 text-red-600 flex-shrink-0" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Explanation */}
          {showExplanation && (
            <div className={`rounded-lg p-4 ${isCorrect ? "bg-green-50 border border-green-200" : "bg-blue-50 border border-blue-200"}`}>
              <p className="font-semibold text-gray-900 mb-2">
                {isCorrect ? "Correct! ✓" : "Not quite..."}
              </p>
              <p className="text-gray-700">{question.explanation}</p>
            </div>
          )}

          {/* Navigation */}
          {showExplanation && (
            <div className="flex justify-between items-center pt-4">
              <p className="text-sm text-gray-600">
                Score: {score}/{currentQuestion + 1}
              </p>
              <button
                onClick={handleNext}
                className="bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
              >
                {currentQuestion < quizQuestions.length - 1 ? "Next Question" : "See Results"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
