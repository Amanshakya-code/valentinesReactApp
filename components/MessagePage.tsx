import React, { useState, useCallback, useMemo } from 'react';
import { Heart, ChevronRight, RotateCcw } from 'lucide-react';
import BackgroundEffects from './BackgroundEffects';

interface MessagePageProps {
  name: string;
}

interface FlyingHeart {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

interface Theme {
  gradient: string;
  particleColor: string; // RGB format
  cardBorder: string;
  button: string;
  text: string;
}

const MessagePage: React.FC<MessagePageProps> = ({ name }) => {
  const [step, setStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [flyingHearts, setFlyingHearts] = useState<FlyingHeart[]>([]);
  
  const messages = [
    "Some people enter your life like a moment.",
    "Some stay like a habit.",
    "And some become the reason your soul feels at home.",
    "You turned ordinary days into memories I never want to outgrow.",
    "Even silence feels kinder when it knows your name.",
    "I don’t look for forever anymore, because I found it once.",
    "In your laughter, I found comfort.",
    "In your presence, I found peace.",
    "In your absence, I learned how deeply I love.",
    `And in every lifetime, in every version of me… it’s you, ${name}. ❤️`
  ];

  // Define themes for each step
  const themes: Theme[] = useMemo(() => {
    // Elegant Bright Colors: Blue, Pista, Lavender, Sunny, Teal, Peach, Indigo, Emerald, Red, Pink
    const list: Theme[] = [
      { // 0: Sky Blue
        gradient: "bg-gradient-to-br from-blue-50 via-sky-50 to-blue-100",
        particleColor: "14, 165, 233", // sky-500
        cardBorder: "border-sky-200",
        button: "bg-sky-500 hover:bg-sky-600 focus:ring-sky-200",
        text: "text-sky-800"
      },
      { // 1: Pista Green (Mint)
        gradient: "bg-gradient-to-br from-emerald-50 via-green-50 to-teal-100",
        particleColor: "16, 185, 129", // emerald-500
        cardBorder: "border-emerald-200",
        button: "bg-emerald-500 hover:bg-emerald-600 focus:ring-emerald-200",
        text: "text-emerald-800"
      },
      { // 2: Lavender
        gradient: "bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-100",
        particleColor: "168, 85, 247", // purple-500
        cardBorder: "border-purple-200",
        button: "bg-purple-500 hover:bg-purple-600 focus:ring-purple-200",
        text: "text-purple-800"
      },
      { // 3: Sunny / Cream
        gradient: "bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-100",
        particleColor: "245, 158, 11", // amber-500
        cardBorder: "border-amber-200",
        button: "bg-amber-500 hover:bg-amber-600 focus:ring-amber-200",
        text: "text-amber-800"
      },
      { // 4: Teal/Cyan
        gradient: "bg-gradient-to-br from-cyan-50 via-teal-50 to-cyan-100",
        particleColor: "6, 182, 212", // cyan-500
        cardBorder: "border-cyan-200",
        button: "bg-cyan-500 hover:bg-cyan-600 focus:ring-cyan-200",
        text: "text-cyan-800"
      },
      { // 5: Peach
        gradient: "bg-gradient-to-br from-orange-50 via-red-50 to-orange-100",
        particleColor: "249, 115, 22", // orange-500
        cardBorder: "border-orange-200",
        button: "bg-orange-500 hover:bg-orange-600 focus:ring-orange-200",
        text: "text-orange-800"
      },
      { // 6: Indigo
        gradient: "bg-gradient-to-br from-indigo-50 via-blue-50 to-indigo-100",
        particleColor: "99, 102, 241", // indigo-500
        cardBorder: "border-indigo-200",
        button: "bg-indigo-500 hover:bg-indigo-600 focus:ring-indigo-200",
        text: "text-indigo-800"
      },
       { // 7: Rose (Approaching pink)
        gradient: "bg-gradient-to-br from-rose-50 via-pink-50 to-red-100",
        particleColor: "244, 63, 94", // rose-500
        cardBorder: "border-rose-200",
        button: "bg-rose-500 hover:bg-rose-600 focus:ring-rose-200",
        text: "text-rose-800"
      },
       { // 8: Deep Red
        gradient: "bg-gradient-to-br from-red-50 via-rose-50 to-pink-100",
        particleColor: "239, 68, 68", // red-500
        cardBorder: "border-red-200",
        button: "bg-red-500 hover:bg-red-600 focus:ring-red-200",
        text: "text-red-800"
      },
      { // 9: FINAL - Baby Pink (Original)
        gradient: "bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100",
        particleColor: "251, 113, 133", // rose-400
        cardBorder: "border-white/60",
        button: "bg-rose-500 hover:bg-rose-600 focus:ring-rose-200",
        text: "text-rose-800"
      }
    ];
    return list;
  }, []);

  const currentTheme = themes[step] || themes[0];

  const triggerHeartBurst = useCallback(() => {
    // Heart Burst Logic
    const newHearts: FlyingHeart[] = [];
    const count = 15;

    for (let i = 0; i < count; i++) {
      newHearts.push({
        id: Date.now() + i,
        left: Math.random() * 100,
        size: 1 + Math.random() * 2,
        duration: 2 + Math.random() * 1.5,
        delay: Math.random() * 0.5,
        color: ['text-white', 'text-pink-100', 'text-rose-200', 'text-red-100'][Math.floor(Math.random() * 4)] // Lighter hearts to match colored backgrounds
      });
    }

    setFlyingHearts(prev => [...prev, ...newHearts]);
    setTimeout(() => {
      setFlyingHearts(prev => prev.filter(h => !newHearts.find(nh => nh.id === h.id)));
    }, 4000);
  }, []);

  const handleNext = () => {
    triggerHeartBurst();
    
    if (step < messages.length - 1) {
      setIsAnimating(true);
      setTimeout(() => {
        setStep(prev => prev + 1);
        setIsAnimating(false);
      }, 500); // Slightly longer for background transition
    }
  };

  const handleReset = () => {
    triggerHeartBurst();
    setIsAnimating(true);
    setTimeout(() => {
      setStep(0);
      setIsAnimating(false);
    }, 500);
  };

  const getButtonText = () => {
    if (step === messages.length - 1) return "Forever Yours";
    if (step === 0) return "Start";
    return "Continue";
  };

  return (
    <>
      {/* Dynamic Background */}
      <BackgroundEffects 
        gradient={currentTheme.gradient} 
        particleColor={currentTheme.particleColor} 
      />

      <div className="min-h-screen flex flex-col items-center justify-center p-6 relative z-10 text-center">
        
        {/* Flying Hearts Overlay */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
          {flyingHearts.map((heart) => (
            <div
              key={heart.id}
              className={`absolute bottom-0 ${heart.color} animate-float-up opacity-0`}
              style={{
                left: `${heart.left}%`,
                width: `${heart.size}rem`,
                height: `${heart.size}rem`,
                animationDuration: `${heart.duration}s`,
                animationDelay: `${heart.delay}s`,
              }}
            >
              <Heart className="w-full h-full fill-current" />
            </div>
          ))}
        </div>

        {/* Splash Header */}
        <div className="absolute top-10 md:top-20 animate-float">
          <h1 className="text-5xl md:text-7xl font-script font-bold bg-white/40 bg-clip-text text-transparent drop-shadow-md pb-2 border-white/20">
            <span className={step === messages.length - 1 ? "bg-gradient-to-r from-rose-500 to-rose-400 bg-clip-text text-transparent" : "text-white/90 drop-shadow-lg"}>
               Hi Princess 💖
            </span>
          </h1>
        </div>

        {/* Main Message Card */}
        <div className="w-full max-w-2xl min-h-[400px] flex flex-col items-center justify-center relative z-30">
          <div 
            className={`transition-all duration-500 transform ${
              isAnimating ? 'opacity-0 scale-95 translate-y-4' : 'opacity-100 scale-100 translate-y-0'
            }`}
          >
            <div className={`bg-white/70 backdrop-blur-md p-8 md:p-12 rounded-[2rem] shadow-xl border relative overflow-hidden transition-colors duration-1000 ${currentTheme.cardBorder}`}>
              {/* Decorative corner hearts - Color adapted to text */}
              <div className={`absolute top-4 left-4 opacity-50 ${currentTheme.text}`}>
                <Heart className="w-8 h-8 fill-current" />
              </div>
              <div className={`absolute bottom-4 right-4 opacity-50 ${currentTheme.text}`}>
                <Heart className="w-8 h-8 fill-current" />
              </div>

              <p className={`text-2xl md:text-4xl font-serif leading-relaxed font-medium transition-colors duration-1000 ${currentTheme.text}`}>
                {messages[step]}
              </p>
            </div>
          </div>

          {/* Action Button */}
          <div className="mt-12">
            {step < messages.length - 1 ? (
              <button
                onClick={handleNext}
                className={`group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-300 font-sans rounded-full hover:shadow-lg hover:-translate-y-1 focus:outline-none focus:ring-4 ${currentTheme.button}`}
              >
                <span className="mr-2 text-lg">{getButtonText()}</span>
                {step === 0 ? (
                  <Heart className="w-5 h-5 fill-white animate-pulse" />
                ) : (
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                )}
              </button>
            ) : (
              <button
                onClick={handleReset}
                className="group inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-rose-500 transition-all bg-white border-2 border-rose-200 rounded-full hover:bg-rose-50 hover:border-rose-300"
              >
                <RotateCcw className="w-4 h-4 mr-2 group-hover:-rotate-180 transition-transform duration-500" />
                Read Again
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default MessagePage;