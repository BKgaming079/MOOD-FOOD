import React, { useState } from 'react';
import { Upload, Video, Loader2, PlayCircle } from 'lucide-react';
import { analyzeVideo } from '../services/geminiService';

const VideoAnalyzer: React.FC = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Simple size check (20MB limit for browser demo stability)
    if (file.size > 20 * 1024 * 1024) {
      alert("Please upload a video smaller than 20MB for this demo.");
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    setResult(null);
    setAnalyzing(true);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = async () => {
        const base64Video = (reader.result as string).split(',')[1];
        const analysis = await analyzeVideo(base64Video, file.type);
        setResult(analysis);
        setAnalyzing(false);
      };
    } catch (err) {
      console.error(err);
      setAnalyzing(false);
      setResult("Error analyzing video.");
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 border border-indigo-100 max-w-xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex p-3 rounded-full bg-indigo-100 text-indigo-600 mb-4">
            <Video size={24} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Visual Food Analyzer</h2>
        <p className="text-gray-500 mt-2">Upload a video of a meal or workout. Gemini Pro will analyze it.</p>
      </div>

      <div className="space-y-6">
        <div className="flex flex-col items-center justify-center w-full">
          {!preview ? (
            <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-gray-300 rounded-2xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <Upload className="w-10 h-10 mb-3 text-gray-400" />
                <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Click to upload video</span></p>
                <p className="text-xs text-gray-500">MP4, WebM (Max 20MB)</p>
              </div>
              <input type="file" className="hidden" accept="video/*" onChange={handleFileChange} />
            </label>
          ) : (
            <div className="relative w-full rounded-2xl overflow-hidden bg-black aspect-video">
                <video src={preview} controls className="w-full h-full object-contain" />
                <button 
                    onClick={() => { setPreview(null); setResult(null); }}
                    className="absolute top-2 right-2 bg-black/50 text-white px-3 py-1 rounded-full text-xs hover:bg-black/80"
                >
                    Change Video
                </button>
            </div>
          )}
        </div>

        {analyzing && (
          <div className="flex flex-col items-center justify-center p-8 bg-indigo-50 rounded-2xl animate-pulse">
            <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mb-2" />
            <p className="text-indigo-800 font-medium">Analyzing nutritional content with Gemini Pro...</p>
          </div>
        )}

        {result && (
          <div className="bg-indigo-50/50 p-6 rounded-2xl border border-indigo-100">
             <h3 className="font-bold text-indigo-900 mb-3 flex items-center gap-2">
                 <PlayCircle size={18} /> Analysis Result
             </h3>
             <p className="text-gray-700 whitespace-pre-wrap text-sm leading-relaxed">{result}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoAnalyzer;