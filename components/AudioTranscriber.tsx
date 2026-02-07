import React, { useState, useRef } from 'react';
import { Mic, Square, Loader2, Sparkles } from 'lucide-react';
import { transcribeAudio } from '../services/geminiService';

const AudioTranscriber: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcription, setTranscription] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      chunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' }); // Gemini handles webm
        processAudio(audioBlob);
        stream.getTracks().forEach(track => track.stop()); // Stop mic
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setTranscription(null);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Microphone access denied or not available.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const processAudio = async (blob: Blob) => {
    setIsProcessing(true);
    try {
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = async () => {
        const base64Audio = (reader.result as string).split(',')[1];
        const text = await transcribeAudio(base64Audio, blob.type);
        setTranscription(text);
        setIsProcessing(false);
      };
    } catch (e) {
      console.error(e);
      setTranscription("Error processing audio.");
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 border border-purple-100 max-w-xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex p-3 rounded-full bg-purple-100 text-purple-600 mb-4">
            <Sparkles size={24} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Voice-to-Diet Coach</h2>
        <p className="text-gray-500 mt-2">Tell us how you feel or what you ate. AI will analyze it.</p>
      </div>

      <div className="flex flex-col items-center gap-6">
        {!isRecording ? (
          <button
            onClick={startRecording}
            disabled={isProcessing}
            className="w-20 h-20 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center shadow-lg shadow-red-200 transition-all hover:scale-110"
          >
            <Mic size={32} />
          </button>
        ) : (
          <div className="flex flex-col items-center gap-4">
              <div className="relative">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75 animate-ping"></span>
                  <button
                    onClick={stopRecording}
                    className="relative w-20 h-20 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-black transition-all"
                  >
                    <Square size={32} />
                  </button>
              </div>
              <p className="text-red-500 font-medium animate-pulse">Recording...</p>
          </div>
        )}

        {isProcessing && (
          <div className="flex items-center gap-2 text-purple-600 font-medium">
            <Loader2 className="animate-spin" />
            <span>Transcribing with Gemini Flash...</span>
          </div>
        )}

        {transcription && (
          <div className="w-full bg-gray-50 p-6 rounded-xl border border-gray-200 mt-4 text-left">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Transcript & Analysis</h4>
            <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">{transcription}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AudioTranscriber;