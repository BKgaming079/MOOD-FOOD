import React, { useState } from 'react';
import { getMoodFoodRecommendation } from '../services/geminiService';
import { DietRecommendation } from '../types';
import { ChefHat, Clock, Smile, Frown, Meh, Utensils, ArrowRight, RefreshCcw, Loader2 } from 'lucide-react';

const MoodSurvey: React.FC = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<DietRecommendation[]>([]);
  
  const [formData, setFormData] = useState({
    mood: '',
    craving: '',
    prepType: '',
    timeOfDay: ''
  });

  const handleNext = () => setStep(step + 1);
  const handleRestart = () => {
    setStep(1);
    setRecommendations([]);
    setFormData({ mood: '', craving: '', prepType: '', timeOfDay: '' });
  };

  const submitSurvey = async () => {
    setLoading(true);
    try {
      const results = await getMoodFoodRecommendation(
        formData.mood,
        formData.craving,
        formData.prepType,
        formData.timeOfDay
      );
      setRecommendations(results);
      setStep(5); // Results step
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const OptionButton = ({ label, selected, onClick, icon: Icon }: any) => (
    <button
      onClick={onClick}
      className={`w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all duration-200 ${
        selected
          ? 'border-green-500 bg-green-50 text-green-700 shadow-md'
          : 'border-gray-100 bg-white hover:border-green-200 hover:bg-green-50/50'
      }`}
    >
      {Icon && <Icon className={selected ? "text-green-600" : "text-gray-400"} />}
      <span className="font-medium text-lg">{label}</span>
    </button>
  );

  return (
    <div className="max-w-2xl mx-auto">
      {step < 5 && (
        <div className="mb-8">
          <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-green-500 transition-all duration-500 ease-out"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
          <p className="text-right text-sm text-gray-400 mt-2">Step {step} of 4</p>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-6 animate-fadeIn">
          <h2 className="text-3xl font-bold text-gray-800">How are you feeling right now?</h2>
          <p className="text-gray-500">Your emotions play a huge role in what your body needs.</p>
          <div className="grid grid-cols-1 gap-4">
            {['Stressed', 'Happy', 'Tired', 'Anxious', 'Sad', 'Energetic'].map(mood => (
              <OptionButton
                key={mood}
                label={mood}
                selected={formData.mood === mood}
                onClick={() => {
                    setFormData({...formData, mood});
                    setTimeout(handleNext, 300);
                }}
                icon={Smile}
              />
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6 animate-fadeIn">
          <h2 className="text-3xl font-bold text-gray-800">What are you craving?</h2>
          <p className="text-gray-500">Be honest! We'll find a healthier alternative.</p>
          <div className="grid grid-cols-1 gap-4">
            {['Sweets / Sugar', 'Salty Snacks', 'Fried / Oily', 'Carbs / Bread', 'Spicy Food', 'Nothing specific'].map(crave => (
              <OptionButton
                key={crave}
                label={crave}
                selected={formData.craving === crave}
                onClick={() => {
                    setFormData({...formData, craving: crave});
                    setTimeout(handleNext, 300);
                }}
                icon={Utensils}
              />
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6 animate-fadeIn">
          <h2 className="text-3xl font-bold text-gray-800">Preference?</h2>
          <div className="grid grid-cols-1 gap-4">
            {['Fresh (Fruits/Salads)', 'Meal Prep (Cooked)', 'Quick Snack', 'Drink / Smoothie'].map(type => (
              <OptionButton
                key={type}
                label={type}
                selected={formData.prepType === type}
                onClick={() => {
                    setFormData({...formData, prepType: type});
                    setTimeout(handleNext, 300);
                }}
                icon={ChefHat}
              />
            ))}
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-6 animate-fadeIn">
          <h2 className="text-3xl font-bold text-gray-800">Time of Day?</h2>
          <div className="grid grid-cols-1 gap-4">
            {['Breakfast', 'Lunch', 'Dinner', 'Late Night'].map(time => (
              <OptionButton
                key={time}
                label={time}
                selected={formData.timeOfDay === time}
                onClick={() => {
                    setFormData({...formData, timeOfDay: time});
                }}
                icon={Clock}
              />
            ))}
          </div>
          <button
            onClick={submitSurvey}
            disabled={!formData.timeOfDay || loading}
            className="w-full py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-green-200 transition-all flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" /> : <>Get My Diet Plan <ArrowRight /></>}
          </button>
        </div>
      )}

      {step === 5 && (
        <div className="animate-fadeIn space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Your Mood Food Plan</h2>
            <p className="text-gray-600">
                Based on feeling <span className="font-semibold text-green-600">{formData.mood}</span> and craving <span className="font-semibold text-orange-500">{formData.craving}</span>.
            </p>
          </div>

          <div className="grid gap-6">
            {recommendations.map((rec, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-xl border border-green-100 flex flex-col md:flex-row gap-6 hover:scale-[1.01] transition-transform">
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{rec.suggestionName}</h3>
                    <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-medium whitespace-nowrap">
                        {rec.preparationTime}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4 leading-relaxed">{rec.description}</p>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Nutritional Benefits</h4>
                    <div className="flex flex-wrap gap-2">
                      {rec.nutritionalBenefits.map((benefit, i) => (
                        <span key={i} className="px-3 py-1 bg-orange-50 text-orange-700 text-sm rounded-lg border border-orange-100">
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex items-center gap-4">
             <div className="p-3 bg-blue-100 rounded-full text-blue-600 flex-shrink-0">
                 <Utensils size={24} />
             </div>
             <div>
                 <h4 className="font-semibold text-blue-900">Want professional help?</h4>
                 <p className="text-blue-700 text-sm">Connect with our certified nutritionists for ₹399/month.</p>
             </div>
          </div>

          <button
            onClick={handleRestart}
            className="w-full py-4 bg-gray-800 hover:bg-gray-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <RefreshCcw size={20} /> Start Over
          </button>
        </div>
      )}
    </div>
  );
};

export default MoodSurvey;