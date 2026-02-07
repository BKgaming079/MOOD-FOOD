import React, { useState, useEffect } from 'react';
import { Plus, Minus, Droplets } from 'lucide-react';

const HydrationTracker: React.FC = () => {
  const [glasses, setGlasses] = useState(0);
  const goal = 8;

  // Simple animation effect on change
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    setAnimating(true);
    const timer = setTimeout(() => setAnimating(false), 300);
    return () => clearTimeout(timer);
  }, [glasses]);

  const percentage = Math.min((glasses / goal) * 100, 100);

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white rounded-3xl shadow-xl border border-blue-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-blue-100 rounded-full text-blue-600">
          <Droplets size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">Hydration Tracker</h2>
          <p className="text-sm text-gray-500">Stay hydrated, stay healthy</p>
        </div>
      </div>

      <div className="relative w-48 h-48 mx-auto mb-8">
        {/* Circular Progress Background */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="96"
            cy="96"
            r="88"
            stroke="currentColor"
            strokeWidth="12"
            fill="transparent"
            className="text-gray-100"
          />
          <circle
            cx="96"
            cy="96"
            r="88"
            stroke="currentColor"
            strokeWidth="12"
            fill="transparent"
            strokeDasharray={552}
            strokeDashoffset={552 - (552 * percentage) / 100}
            className={`text-blue-500 transition-all duration-1000 ease-out ${percentage >= 100 ? 'text-green-500' : ''}`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-4xl font-bold transition-transform ${animating ? 'scale-110' : 'scale-100'} text-gray-800`}>
            {glasses}
          </span>
          <span className="text-gray-400 text-sm">of {goal} glasses</span>
        </div>
      </div>

      <div className="flex justify-center items-center gap-6">
        <button
          onClick={() => setGlasses(Math.max(0, glasses - 1))}
          className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors"
        >
          <Minus size={20} />
        </button>
        
        <div className="text-center">
           <p className="font-medium text-blue-600">
             {percentage >= 100 ? 'Goal Reached!' : 'Keep Drinking!'}
           </p>
        </div>

        <button
          onClick={() => setGlasses(glasses + 1)}
          className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded-xl text-center">
        <p className="text-sm text-blue-800">
          "Proper hydration is often a neglected nutrient. We remind you to drink water regularly!"
        </p>
      </div>
    </div>
  );
};

export default HydrationTracker;