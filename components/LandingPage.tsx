import React, { useState } from 'react';
import { generateUniqueId } from '../utils/urlEncoder';
import { Heart, Link as LinkIcon, Sparkles } from 'lucide-react';
import BackgroundEffects from './BackgroundEffects';

const LandingPage: React.FC = () => {
  const [name, setName] = useState('');
  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Generate a simulated database ID
    const uniqueId = generateUniqueId();
    
    // Create query parameters
    const params = new URLSearchParams();
    params.set('name', name.trim());
    
    const baseUrl = window.location.origin + window.location.pathname;
    // Ensure we don't double slash if pathname ends in /
    const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
    
    // Create the clean link: baseURL/#/val/uniqueID?name=Value
    const link = `${cleanBaseUrl}#/val/${uniqueId}?${params.toString()}`;
    
    setGeneratedLink(link);
    setCopied(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <BackgroundEffects 
        gradient="bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100"
        particleColor="251, 113, 133"
      />
      <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
        <div className="bg-white/80 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-2xl shadow-rose-200 w-full max-w-lg border border-white">
          <div className="text-center mb-10">
            <div className="flex justify-center mb-4">
              <span className="bg-rose-100 p-3 rounded-full">
                 <Sparkles className="w-8 h-8 text-rose-500" />
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-script font-bold text-rose-600 mb-2">
              Create a Moment
            </h1>
            <p className="text-rose-400 font-sans">
              Make something beautiful for your special one.
            </p>
          </div>

          {!generatedLink ? (
            <form onSubmit={handleGenerate} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="block text-sm font-semibold text-rose-500 uppercase tracking-wider">
                  Who is your Princess?
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter her name..."
                  className="w-full px-6 py-4 rounded-xl border-2 border-rose-100 bg-rose-50/50 text-rose-800 placeholder-rose-300 focus:border-rose-400 focus:ring-4 focus:ring-rose-100 transition-all outline-none font-sans text-lg"
                  autoComplete="off"
                />
              </div>
              
              <button
                type="submit"
                disabled={!name.trim()}
                className="w-full bg-gradient-to-r from-rose-400 to-rose-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-rose-200 hover:shadow-xl hover:shadow-rose-300 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
              >
                <span>Create Surprise</span>
                <Heart className="w-5 h-5 fill-current group-hover:animate-pulse" />
              </button>
            </form>
          ) : (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-rose-50 rounded-xl p-6 border border-rose-100">
                <p className="text-rose-800 font-medium mb-2 text-center">Your unique link is ready!</p>
                <div className="bg-white rounded-lg p-3 border border-rose-200 break-all text-sm text-gray-500 font-mono mb-4 text-center">
                  {generatedLink}
                </div>
                <button
                  onClick={copyToClipboard}
                  className={`w-full py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                    copied 
                      ? 'bg-green-100 text-green-600 border border-green-200' 
                      : 'bg-white text-rose-500 border-2 border-rose-200 hover:border-rose-400'
                  }`}
                >
                  {copied ? (
                    <>Copied! ✨</>
                  ) : (
                    <>
                      <LinkIcon className="w-4 h-4" /> Copy Link
                    </>
                  )}
                </button>
              </div>
              
              <button
                onClick={() => {
                  setGeneratedLink('');
                  setName('');
                }}
                className="w-full text-rose-400 text-sm hover:text-rose-600 font-medium transition-colors"
              >
                Create another one
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default LandingPage;