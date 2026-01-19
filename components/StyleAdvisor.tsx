
import React, { useState } from 'react';
import { getStyleRecommendation } from '../services/gemini';
import { Sparkles, Loader2, Send, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';

// Added lang to fix TypeScript error in App.tsx
const StyleAdvisor: React.FC<{ lang: Language }> = ({ lang }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setLoading(true);
    const recommendation = await getStyleRecommendation(query);
    setResult(recommendation);
    setLoading(false);
  };

  return (
    <div className="py-20 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#c0a080]/10 text-[#c0a080] border border-[#c0a080]/20 mb-6">
          <Sparkles size={18} />
          <span className="text-sm font-semibold uppercase tracking-widest">Powered by Gemini AI</span>
        </div>
        <h2 className="text-4xl font-serif font-bold mb-4">Virtual Style Consultation</h2>
        <p className="text-gray-400">Not sure what cut suits you? Describe your face shape, hair type, or the occasion, and our AI will suggest the perfect look.</p>
      </div>

      <div className="bg-[#161d1b] border border-white/5 rounded-3xl p-8 shadow-2xl">
        <form onSubmit={handleSubmit} className="mb-10">
          <div className="relative">
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., 'I have a square face and thick hair. I need something professional but stylish for an office job in downtown Calgary...'"
              className="w-full bg-[#0f1412] border border-white/10 rounded-2xl p-6 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#c0a080]/50 min-h-[120px] transition-all"
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="absolute bottom-4 right-4 p-3 rounded-xl bg-[#c0a080] text-[#0f1412] hover:bg-[#d4b595] disabled:opacity-50 transition-all"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Send size={20} />}
            </button>
          </div>
        </form>

        {result && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="grid md:grid-cols-3 gap-6">
              {result.recommendations.map((rec: any, idx: number) => (
                <div key={idx} className="bg-[#0f1412] border border-white/5 p-5 rounded-2xl">
                  <h4 className="text-[#c0a080] font-serif font-bold mb-2">{rec.styleName}</h4>
                  <p className="text-sm text-gray-400 mb-4">{rec.reason}</p>
                  <div className="text-[10px] uppercase font-bold tracking-tighter text-gray-500">
                    Maintenance: {rec.maintenanceLevel}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-white/5 pt-8 grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="flex items-center gap-2 text-white font-bold mb-3">
                  <CheckCircle2 size={18} className="text-[#c0a080]" />
                  Beard Advice
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed">{result.beardAdvice}</p>
              </div>
              <div>
                <h4 className="flex items-center gap-2 text-white font-bold mb-3">
                  <CheckCircle2 size={18} className="text-[#c0a080]" />
                  Expert Tip
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed">{result.generalTip}</p>
              </div>
            </div>
            
            <div className="bg-[#c0a080]/5 border border-[#c0a080]/20 rounded-xl p-4 text-center">
              <p className="text-[#c0a080] text-sm">Mention these styles to your barber during your next visit at Iron & Ember!</p>
            </div>
          </div>
        )}

        {!result && !loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button 
              onClick={() => setQuery("I want a low-maintenance cut for an active lifestyle.")}
              className="p-4 border border-white/5 rounded-xl text-left text-sm text-gray-500 hover:bg-white/5 transition-all"
            >
              "I want a low-maintenance cut..."
            </button>
            <button 
              onClick={() => setQuery("Classic professional look for a wedding next month.")}
              className="p-4 border border-white/5 rounded-xl text-left text-sm text-gray-500 hover:bg-white/5 transition-all"
            >
              "Classic professional look for a wedding..."
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default StyleAdvisor;
