import React, { useState } from 'react';
import { Heart, Droplets, MessageCircle, Phone, User, Home, Calendar, TrendingUp, Apple, Coffee, Utensils, Moon, CheckCircle, Clock, Star, Video } from 'lucide-react';
import { Mentor } from './types';

interface SurveyQuestion {
  question: string;
  options: string[];
  key: string;
}

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [surveyStep, setSurveyStep] = useState(0);
  const [waterIntake, setWaterIntake] = useState(4);
  const [surveyData, setSurveyData] = useState({
    mood: '',
    craving: '',
    mealType: '',
    freshOrPrep: ''
  });

  // --- CONFIGURATION: MENTOR DATA ---
  // Replace these numbers and links with real ones for production
  const mentors: Mentor[] = [
    {
      id: '1',
      name: 'Dr. Kavita Sharma',
      role: 'Certified Nutritionist',
      initials: 'DK',
      rating: '4.9',
      reviews: '250+',
      specialties: 'Weight Management, Diabetes, PCOS',
      gradient: 'from-purple-400 to-pink-400',
      iconColor: 'bg-purple-50',
      whatsappNumber: '919876543210', // Example number
      meetLink: 'https://meet.google.com/landing' // Example Meet link
    },
    {
      id: '2',
      name: 'Rajesh Patel',
      role: 'Sports Nutritionist',
      initials: 'RP',
      rating: '4.8',
      reviews: '180+',
      specialties: 'Fitness, Keto Diet, Muscle Building',
      gradient: 'from-blue-400 to-cyan-400',
      iconColor: 'bg-blue-50',
      whatsappNumber: '919876543211',
      meetLink: 'https://meet.google.com/landing'
    },
    {
      id: '3',
      name: 'Anita Mehta',
      role: 'Clinical Dietitian',
      initials: 'AM',
      rating: '5.0',
      reviews: '320+',
      specialties: 'Heart Health, Thyroid, Gut Health',
      gradient: 'from-green-400 to-emerald-400',
      iconColor: 'bg-green-50',
      whatsappNumber: '919876543212',
      meetLink: 'https://meet.google.com/landing'
    }
  ];

  // Survey questions
  const surveyQuestions: SurveyQuestion[] = [
    {
      question: "How are you feeling right now?",
      options: ['Happy 😊', 'Stressed 😰', 'Tired 😴', 'Energetic ⚡', 'Sad 😢', 'Anxious 😟'],
      key: 'mood'
    },
    {
      question: "What are you craving?",
      options: ['Something Sweet 🍰', 'Savory & Salty 🍟', 'Spicy 🌶️', 'Comfort Food 🍕', 'Fresh & Light 🥗', 'Protein Rich 🥩'],
      key: 'craving'
    },
    {
      question: "What time is it?",
      options: ['Breakfast 🌅', 'Mid-Morning Snack ☕', 'Lunch 🌞', 'Evening Snack 🍎', 'Dinner 🌙', 'Late Night 🌃'],
      key: 'mealType'
    },
    {
      question: "What suits you better?",
      options: ['Fresh Meal 🔥', 'Meal Prep 📦'],
      key: 'freshOrPrep'
    }
  ];

  const handleSurveyAnswer = (value: string) => {
    const currentQuestion = surveyQuestions[surveyStep];
    setSurveyData({...surveyData, [currentQuestion.key]: value});
    
    if (surveyStep < surveyQuestions.length - 1) {
      setSurveyStep(surveyStep + 1);
    } else {
      setCurrentScreen('recommendations');
      setSurveyStep(0);
    }
  };

  const addWater = () => {
    if (waterIntake < 12) setWaterIntake(waterIntake + 1);
  };

  // --- CONNECTIVITY HANDLERS ---
  const handleMessage = (mentor: Mentor) => {
    const text = encodeURIComponent(`Hi ${mentor.name}! I need help with my diet plan from Mood Food app.`);
    // Opens WhatsApp (Web or App)
    window.open(`https://wa.me/${mentor.whatsappNumber}?text=${text}`, '_blank');
  };

  const handleCall = (mentor: Mentor) => {
    // Opens Google Meet
    window.open(mentor.meetLink, '_blank');
  };

  // Home Screen
  const HomeScreen = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-3xl p-6 text-white shadow-lg shadow-green-200">
        <h2 className="text-2xl font-bold mb-2">Welcome to Mood Food! 🌟</h2>
        <p className="text-green-50">Eat healthy, feel amazing</p>
        <button 
          onClick={() => setCurrentScreen('survey')}
          className="mt-4 bg-white text-green-600 px-6 py-3 rounded-full font-semibold hover:bg-green-50 transition shadow-sm"
        >
          Start Your Food Journey
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-50 rounded-2xl p-5 border-2 border-blue-100 shadow-sm">
          <Droplets className="text-blue-500 mb-3" size={32} />
          <h3 className="font-bold text-gray-800 mb-1">Hydration</h3>
          <p className="text-sm text-gray-600">Track water intake</p>
          <button 
            onClick={() => setCurrentScreen('hydration')}
            className="mt-3 text-blue-600 text-sm font-semibold"
          >
            Open Tracker →
          </button>
        </div>

        <div className="bg-purple-50 rounded-2xl p-5 border-2 border-purple-100 shadow-sm">
          <MessageCircle className="text-purple-500 mb-3" size={32} />
          <h3 className="font-bold text-gray-800 mb-1">Mentors</h3>
          <p className="text-sm text-gray-600">24/7 Expert Help</p>
          <button 
            onClick={() => setCurrentScreen('mentors')}
            className="mt-3 text-purple-600 text-sm font-semibold"
          >
            Chat Now →
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 border-2 border-gray-100 shadow-sm">
        <h3 className="font-bold text-gray-800 mb-4 flex items-center">
          <TrendingUp className="mr-2 text-green-500" size={20} />
          Your Progress
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600 text-sm">Water Goal</span>
            <span className="font-semibold text-blue-600">{waterIntake}/8 glasses</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-blue-500 h-2 rounded-full transition-all duration-500" style={{width: `${(waterIntake/8)*100}%`}}></div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-orange-50 to-pink-50 rounded-2xl p-5 border-2 border-orange-100 shadow-sm">
        <h3 className="font-bold text-gray-800 mb-3">Premium Plans 💎</h3>
        <div className="space-y-2 text-sm">
          <div className="flex items-center">
            <CheckCircle className="text-green-500 mr-2" size={16} />
            <span className="text-gray-700">Basic recommendations - FREE</span>
          </div>
          <div className="flex items-center">
            <CheckCircle className="text-green-500 mr-2" size={16} />
            <span className="text-gray-700">Hydration tracker - FREE</span>
          </div>
          <div className="flex items-center">
            <CheckCircle className="text-blue-500 mr-2" size={16} />
            <span className="text-gray-700">Personalized diet - ₹149/3 months</span>
          </div>
          <div className="flex items-center">
            <CheckCircle className="text-purple-500 mr-2" size={16} />
            <span className="text-gray-700">Expert consultation - ₹399/month</span>
          </div>
        </div>
      </div>
    </div>
  );

  // Survey Screen
  const SurveyScreen = () => {
    const currentQuestion = surveyQuestions[surveyStep];
    const progress = ((surveyStep + 1) / surveyQuestions.length) * 100;

    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => surveyStep > 0 ? setSurveyStep(surveyStep - 1) : setCurrentScreen('home')}
            className="text-gray-600 hover:text-gray-900"
          >
            ← Back
          </button>
          <span className="text-sm text-gray-600">Step {surveyStep + 1} of {surveyQuestions.length}</span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-green-500 h-2 rounded-full transition-all duration-300" style={{width: `${progress}%`}}></div>
        </div>

        <div className="bg-white rounded-3xl p-8 text-center border-2 border-gray-100 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-8">{currentQuestion.question}</h2>
          <div className="grid grid-cols-2 gap-4">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSurveyAnswer(option)}
                className="bg-gradient-to-br from-green-50 to-blue-50 border-2 border-gray-200 rounded-2xl p-5 hover:border-green-400 hover:shadow-lg transition text-center transform hover:scale-105"
              >
                <span className="font-semibold text-gray-800">{option}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Recommendations Screen
  const RecommendationsScreen = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between">
        <button onClick={() => setCurrentScreen('home')} className="text-gray-600 hover:text-gray-900">← Home</button>
        <h2 className="font-bold text-gray-800">Your Recommendations</h2>
        <div></div>
      </div>

      <div className="bg-gradient-to-r from-green-400 to-emerald-500 rounded-3xl p-6 text-white shadow-lg shadow-green-200">
        <h3 className="text-xl font-bold mb-2">Based on your mood...</h3>
        <p className="text-green-50">Here are healthy alternatives to satisfy your cravings!</p>
      </div>

      <div className="space-y-4">
        <div className="bg-white rounded-2xl p-5 border-2 border-orange-100 shadow-md">
          <div className="flex items-start">
            <Apple className="text-orange-500 mr-4 mt-1" size={32} />
            <div className="flex-1">
              <h3 className="font-bold text-gray-800 mb-2">Natural Sweets</h3>
              <p className="text-sm text-gray-600 mb-3">Instead of processed sugar, try these:</p>
              <div className="space-y-2">
                <div className="bg-orange-50 rounded-xl p-3">
                  <p className="font-semibold text-gray-800">🍎 Fresh Fruits</p>
                  <p className="text-xs text-gray-600">Apples, berries, mangoes - natural sugars with fiber</p>
                </div>
                <div className="bg-orange-50 rounded-xl p-3">
                  <p className="font-semibold text-gray-800">🌰 Dates & Nuts</p>
                  <p className="text-xs text-gray-600">Energy-boosting and satisfying</p>
                </div>
                <div className="bg-orange-50 rounded-xl p-3">
                  <p className="font-semibold text-gray-800">🍫 Dark Chocolate (70%+)</p>
                  <p className="text-xs text-gray-600">Rich in antioxidants, lower sugar</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border-2 border-green-100 shadow-md">
          <h3 className="font-bold text-gray-800 mb-3 flex items-center">
            <Coffee className="mr-2 text-green-500" size={20} />
            Quick Recipe Idea
          </h3>
          <div className="bg-green-50 rounded-xl p-4">
            <p className="font-semibold text-gray-800 mb-2">Banana Nice Cream 🍌</p>
            <p className="text-sm text-gray-600 mb-2">Freeze bananas, blend until creamy. Add cocoa powder or berries!</p>
            <div className="flex items-center text-xs text-gray-500 mt-2">
              <Clock size={14} className="mr-1" />
              <span>5 mins</span>
            </div>
          </div>
        </div>
      </div>

      <button 
        onClick={() => setCurrentScreen('mentors')}
        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-2xl font-semibold hover:shadow-lg transition transform active:scale-95"
      >
        Need More Help? Chat with a Mentor
      </button>
    </div>
  );

  // Hydration Screen
  const HydrationScreen = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between">
        <button onClick={() => setCurrentScreen('home')} className="text-gray-600 hover:text-gray-900">← Home</button>
        <h2 className="font-bold text-gray-800">Hydration Tracker</h2>
        <div></div>
      </div>

      <div className="bg-gradient-to-br from-blue-400 to-cyan-500 rounded-3xl p-8 text-white text-center shadow-lg shadow-blue-200">
        <Droplets className="mx-auto mb-4" size={64} />
        <h3 className="text-4xl font-bold mb-2">{waterIntake}/8</h3>
        <p className="text-blue-50">Glasses of water today</p>
      </div>

      <div className="bg-white rounded-2xl p-6 border-2 border-blue-100 shadow-md">
        <h3 className="font-bold text-gray-800 mb-4">Track Your Water</h3>
        <div className="grid grid-cols-4 gap-3 mb-6">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className={`aspect-square rounded-xl flex items-center justify-center transition-all duration-300 ${
                i < waterIntake ? 'bg-blue-500 scale-100' : 'bg-gray-200 scale-90'
              }`}
            >
              <Droplets className={i < waterIntake ? 'text-white' : 'text-gray-400'} size={24} />
            </div>
          ))}
        </div>
        <button
          onClick={addWater}
          className="w-full bg-blue-500 text-white py-4 rounded-2xl font-semibold hover:bg-blue-600 transition shadow-lg shadow-blue-200 active:scale-95"
        >
          + Add a Glass
        </button>
      </div>

      <div className="bg-blue-50 rounded-2xl p-5 border-2 border-blue-100">
        <h3 className="font-bold text-gray-800 mb-3">💧 Hydration Tips</h3>
        <ul className="space-y-2 text-sm text-gray-600">
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>Drink a glass of water when you wake up</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>Keep a water bottle with you at all times</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>Set reminders every 2 hours</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>Add lemon or cucumber for flavor</span>
          </li>
        </ul>
      </div>
    </div>
  );

  // Mentors Screen
  const MentorsScreen = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between">
        <button onClick={() => setCurrentScreen('home')} className="text-gray-600 hover:text-gray-900">← Home</button>
        <h2 className="font-bold text-gray-800">Expert Mentors</h2>
        <div></div>
      </div>

      <div className="bg-gradient-to-r from-purple-400 to-pink-500 rounded-3xl p-6 text-white shadow-lg shadow-purple-200">
        <h3 className="text-xl font-bold mb-2">24/7 Professional Support</h3>
        <p className="text-purple-50">Certified nutritionists & dietitians ready to help</p>
      </div>

      <div className="space-y-4">
        {mentors.map((mentor) => (
          <div key={mentor.id} className="bg-white rounded-2xl p-5 border-2 border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className={`w-14 h-14 bg-gradient-to-br ${mentor.gradient} rounded-full flex items-center justify-center text-white font-bold text-xl mr-4 shadow-sm`}>
                {mentor.initials}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-800">{mentor.name}</h3>
                <p className="text-sm text-gray-600">{mentor.role}</p>
                <div className="flex items-center mt-1">
                  <Star className="text-yellow-400 fill-yellow-400" size={14} />
                  <span className="text-sm text-gray-700 ml-1">{mentor.rating} ({mentor.reviews} reviews)</span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <button 
                  onClick={() => handleCall(mentor)}
                  className="bg-green-500 text-white p-2 rounded-xl hover:bg-green-600 transition shadow-sm active:scale-95"
                  title="Video Call (Google Meet)"
                >
                  <Video size={18} />
                </button>
                <button 
                  onClick={() => handleMessage(mentor)}
                  className="bg-blue-500 text-white p-2 rounded-xl hover:bg-blue-600 transition shadow-sm active:scale-95"
                  title="Message (WhatsApp)"
                >
                  <MessageCircle size={18} />
                </button>
              </div>
            </div>
            <div className={`${mentor.iconColor} rounded-xl p-3`}>
              <p className="text-xs text-gray-600">Specializes in: {mentor.specialties}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-orange-50 to-pink-50 rounded-2xl p-5 border-2 border-orange-100 shadow-sm">
        <h3 className="font-bold text-gray-800 mb-3">Consultation Pricing 💰</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between items-center">
            <span className="text-gray-700">Single Chat Session</span>
            <span className="font-bold text-gray-800">FREE</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700">Monthly Subscription</span>
            <span className="font-bold text-purple-600">₹399</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700">Personalized Diet Plan</span>
            <span className="font-bold text-blue-600">₹149/3mo</span>
          </div>
        </div>
      </div>
    </div>
  );

  // Bottom Navigation
  const BottomNav = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 z-50">
      <div className="max-w-md mx-auto flex justify-around">
        <button
          onClick={() => setCurrentScreen('home')}
          className={`flex flex-col items-center transition-colors ${currentScreen === 'home' ? 'text-green-500' : 'text-gray-400 hover:text-green-300'}`}
        >
          <Home size={24} />
          <span className="text-xs mt-1">Home</span>
        </button>
        <button
          onClick={() => setCurrentScreen('survey')}
          className={`flex flex-col items-center transition-colors ${currentScreen === 'survey' || currentScreen === 'recommendations' ? 'text-green-500' : 'text-gray-400 hover:text-green-300'}`}
        >
          <Utensils size={24} />
          <span className="text-xs mt-1">Food</span>
        </button>
        <button
          onClick={() => setCurrentScreen('hydration')}
          className={`flex flex-col items-center transition-colors ${currentScreen === 'hydration' ? 'text-green-500' : 'text-gray-400 hover:text-green-300'}`}
        >
          <Droplets size={24} />
          <span className="text-xs mt-1">Water</span>
        </button>
        <button
          onClick={() => setCurrentScreen('mentors')}
          className={`flex flex-col items-center transition-colors ${currentScreen === 'mentors' ? 'text-green-500' : 'text-gray-400 hover:text-green-300'}`}
        >
          <MessageCircle size={24} />
          <span className="text-xs mt-1">Mentors</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 font-sans">
      <div className="max-w-md mx-auto pb-24 px-4 pt-6">
        {currentScreen === 'home' && <HomeScreen />}
        {currentScreen === 'survey' && <SurveyScreen />}
        {currentScreen === 'recommendations' && <RecommendationsScreen />}
        {currentScreen === 'hydration' && <HydrationScreen />}
        {currentScreen === 'mentors' && <MentorsScreen />}
      </div>
      <BottomNav />
    </div>
  );
};

export default App;