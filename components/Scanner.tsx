
import React, { useRef, useState, useEffect } from 'react';
import { analyzeFruit } from '../services/gemini';
import { FruitAnalysis, ScanResult } from '../types';

interface ScannerProps {
  onResult: (result: ScanResult) => void;
}

const Scanner: React.FC<ScannerProps> = ({ onResult }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<FruitAnalysis | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const startCamera = async () => {
    try {
      setError(null);
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Your browser does not support camera access or you are in a non-secure context.");
      }

      let newStream: MediaStream;
      try {
        // Try to get the back camera first
        newStream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment' } 
        });
      } catch (e) {
        console.warn("Could not access environment camera, falling back to default.", e);
        // Fallback to any camera
        newStream = await navigator.mediaDevices.getUserMedia({ 
          video: true 
        });
      }
      
      setStream(newStream);
      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
      }
    } catch (err: any) {
      console.error("Camera access error:", err);
      if (err.name === 'NotAllowedError') {
        setError("Camera access denied. Please allow camera permissions in your browser settings.");
      } else if (err.name === 'NotFoundError') {
        setError("No camera found on this device.");
      } else {
        setError(err.message || "Unable to access camera. Please use file upload instead.");
      }
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  const handleCapture = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    
    // Ensure video is playing and has dimensions
    if (video.readyState !== 4) {
      setError("Camera is not ready yet. Please wait a moment.");
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const base64 = canvas.toDataURL('image/jpeg', 0.8);
    setCapturedImage(base64);
    processImage(base64.split(',')[1]);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setCapturedImage(base64);
      processImage(base64.split(',')[1]);
    };
    reader.readAsDataURL(file);
  };

  const processImage = async (base64Data: string) => {
    setLoading(true);
    setError(null);
    stopCamera();
    
    try {
      const result = await analyzeFruit(base64Data);
      if (result.name === "Unknown") {
        throw new Error("No fruit detected. Please try again with a clearer image of a fruit.");
      }
      setAnalysis(result);
      onResult({
        id: Date.now().toString(),
        date: new Date().toISOString(),
        fruit: result,
        image: `data:image/jpeg;base64,${base64Data}`
      });
    } catch (err: any) {
      setError(err.message || "Something went wrong during analysis.");
      setCapturedImage(null);
      startCamera();
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setAnalysis(null);
    setCapturedImage(null);
    setError(null);
    startCamera();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {!analysis && !loading && (
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <h2 className="text-xl font-bold mb-4 text-center">Fruit Scanner</h2>
          
          <div className="relative aspect-video bg-slate-900 rounded-2xl overflow-hidden mb-6">
            {!error && (
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted 
                className="w-full h-full object-cover" 
              />
            )}
            {error && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white bg-slate-800">
                <span className="text-4xl mb-4">📷</span>
                <p className="text-sm font-medium mb-4">{error}</p>
                <button 
                  onClick={startCamera}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold transition-colors"
                >
                  Retry Camera
                </button>
              </div>
            )}
            {!error && !stream && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-900 text-white">
                <p className="text-sm animate-pulse">Initializing Camera...</p>
              </div>
            )}
            <div className="absolute inset-0 pointer-events-none border-[30px] border-black/20">
              <div className="w-full h-full border-2 border-emerald-500/50 rounded-lg"></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={handleCapture}
              disabled={!!error || !stream}
              className="flex items-center justify-center gap-2 bg-emerald-600 text-white font-bold py-4 px-6 rounded-2xl hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 shadow-md"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Capture
            </button>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center gap-2 bg-slate-100 text-slate-700 font-bold py-4 px-6 rounded-2xl hover:bg-slate-200 transition-all active:scale-95"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              Upload
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileUpload} 
            />
          </div>
        </div>
      )}

      {loading && (
        <div className="bg-white p-12 rounded-3xl shadow-sm border border-slate-100 text-center space-y-6">
          <div className="relative w-24 h-24 mx-auto">
            <div className="absolute inset-0 border-4 border-emerald-100 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-emerald-500 rounded-full border-t-transparent animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center text-2xl">🍎</div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Analyzing Fruit...</h2>
            <p className="text-slate-500 mt-2">Connecting to Gemini AI for accurate prediction</p>
          </div>
          <div className="max-w-xs mx-auto space-y-2">
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 animate-[loading_2s_ease-in-out_infinite]"></div>
            </div>
          </div>
        </div>
      )}

      {analysis && capturedImage && (
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden animate-in slide-in-from-bottom-8 duration-500">
          <div className="relative h-64 sm:h-80">
            <img src={capturedImage} className="w-full h-full object-cover" alt="Scan result" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-emerald-500 text-white text-[10px] uppercase font-black px-2 py-0.5 rounded-md tracking-wider">
                    Verified ID
                  </span>
                  <span className="text-white/80 text-xs font-medium">Confidence: {analysis.confidence}%</span>
                </div>
                <h2 className="text-3xl font-bold text-white leading-tight">{analysis.name}</h2>
                <p className="text-emerald-300 text-sm italic">{analysis.scientificName}</p>
              </div>
              <button 
                onClick={reset}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white px-4 py-2 rounded-xl text-sm font-bold transition-colors"
              >
                Scan Again
              </button>
            </div>
          </div>

          <div className="p-8 space-y-8">
            <section>
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="p-1 bg-pink-100 text-pink-600 rounded-lg">❤️</span>
                Health Benefits
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {analysis.healthBenefits.map((benefit, i) => (
                  <div key={i} className="bg-pink-50/50 p-4 rounded-2xl flex gap-3 border border-pink-100/50">
                    <span className="text-pink-500 font-bold">0{i+1}.</span>
                    <p className="text-slate-600 text-sm leading-relaxed">{benefit}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-slate-50 p-6 rounded-2xl">
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="p-1 bg-amber-100 text-amber-600 rounded-lg">📊</span>
                Nutritional Facts (per 100g)
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Calories', val: analysis.nutritionalFacts.calories, color: 'text-amber-600' },
                  { label: 'Vitamin C', val: analysis.nutritionalFacts.vitaminC, color: 'text-orange-600' },
                  { label: 'Fiber', val: analysis.nutritionalFacts.fiber, color: 'text-emerald-600' },
                  { label: 'Potassium', val: analysis.nutritionalFacts.potassium, color: 'text-blue-600' },
                ].map((item, i) => (
                  <div key={i} className="text-center">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">{item.label}</p>
                    <p className={`text-xl font-black ${item.color}`}>{item.val}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <section>
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <span className="p-1 bg-indigo-100 text-indigo-600 rounded-lg">👨‍🍳</span>
                  Culinary Uses
                </h3>
                <ul className="space-y-2">
                  {analysis.culinaryUses.map((use, i) => (
                    <li key={i} className="text-slate-600 text-sm flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></div>
                      {use}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <span className="p-1 bg-purple-100 text-purple-600 rounded-lg">💡</span>
                  Fun Fact
                </h3>
                <p className="text-slate-600 text-sm bg-purple-50 p-4 rounded-2xl italic">
                  "{analysis.funFact}"
                </p>
              </section>
            </div>
          </div>
        </div>
      )}

      <canvas ref={canvasRef} className="hidden" />
      
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  );
};

export default Scanner;
