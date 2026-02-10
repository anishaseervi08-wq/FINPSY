import { X, CheckCircle } from "lucide-react";

interface TopicDetailProps {
  title: string;
  content: {
    overview: string;
    keyPoints: string[];
    tips: string[];
  };
  onClose: () => void;
}

export function TopicDetail({ title, content, onClose }: TopicDetailProps) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="size-5" />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Overview</h3>
            <p className="text-gray-700 leading-relaxed">{content.overview}</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Points</h3>
            <ul className="space-y-2">
              {content.keyPoints.map((point, index) => (
                <li key={index} className="flex gap-3 text-gray-700">
                  <CheckCircle className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Practical Tips</h3>
            <div className="bg-blue-50 rounded-lg p-4 space-y-2">
              {content.tips.map((tip, index) => (
                <p key={index} className="text-gray-700">
                  <span className="font-semibold text-blue-700">Tip {index + 1}:</span> {tip}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
