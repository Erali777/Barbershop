
import React, { useState, useRef } from 'react';
import { Camera, Upload, Sparkles, Loader2, RefreshCw, Check, AlertCircle } from 'lucide-react';
import { visualizeStyle } from '../services/gemini';
import { Language } from '../types';

const Visualizer: React.FC<{ lang: Language }> = ({ lang }) => {
  const [prompt, setPrompt] = useState('');
  const [base64Image, setBase64Image] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        const base64Data = result.split(',')[1];
        setBase64Image(base64Data);
        setMimeType(file.type);
        setResultImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVisualize = async () => {
    if (!prompt.trim() && !base64Image) return;
    
    setIsLoading(true);
    setError(null);
    try {
      const result = await visualizeStyle(prompt, base64Image || undefined, mimeType || undefined);
      if (result) {
        setResultImage(result);
      } else {
        setError("Could not generate image. Please try a different prompt.");
      }
    } catch (err) {
      setError("An error occurred while generating. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  const t = {
    en: {
      title: "AI Style Visualizer",
      desc: "See your new look before you commit. Upload a photo or describe a style.",
      placeholder: "e.g., 'Skin fade with a pompadour', 'Textured crop with beard'",
      upload: "Upload Photo",
      generate: "Visualize Style",
      result: "Your New Look",
      back: "Try Again",
      loading: "Styling..."
    },
    ru: {
      title: "ИИ Визуализатор Стиля",
      desc: "Увидьте свой новый образ до стрижки. Загрузите фото или опишите стиль.",
      placeholder: "напр., 'Скин фейд с помпадуром', 'Текстурированный кроп с бородой'",
      upload: "Загрузить фото",
      generate: "Визуализировать",
      result: "Ваш новый образ",
      back: "Попробовать снова",
      loading: "Стилизация..."
    },
    es: {
      title: "Visualizador de Estilo IA",
      desc: "Mira tu nuevo look antes de comprometerte. Sube una foto o describe un estilo.",
      placeholder: "ej., 'Desvanecido con pompadour', 'Crop texturizado con barba'",
      upload: "Subir Foto",
      generate: "Visualizar Estilo",
      result: "Tu Nuevo Look",
      back: "Intentar de Nuevo",
      loading: "Estilizando..."
    },
    fr: {
      title: "Visualiseur de Style IA",
      desc: "Voyez votre nouveau look avant de vous engager. Téléchargez une photo ou décrivez un style.",
      placeholder: "ex: 'Dégradé avec pompadour', 'Coupe texturée avec barbe'",
      upload: "Télécharger une Photo",
      generate: "Visualiser le Style",
      result: "Votre Nouveau Look",
      back: "Réessayer",
      loading: "Stylisation..."
    }
  }[lang];

  return (
    <div className="py-12 md:py-20 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#c0a080]/10 text-[#c0a080] border border-[#c0a080]/20 mb-6">
          <Sparkles size={18} />
          <span className="text-sm font-semibold uppercase tracking-widest">Image Generation</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">{t.title}</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">{t.desc}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Input Area */}
        <div className="bg-[#161d1b] border border-white/5 rounded-3xl p-6 md:p-8 shadow-2xl">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-[#c0a080] mb-3 uppercase tracking-wider">
                1. {t.upload} (Optional)
              </label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`relative h-48 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all ${
                  base64Image ? 'border-[#c0a080] bg-[#c0a080]/5' : 'border-white/10 hover:border-white/20'
                }`}
              >
                {base64Image ? (
                  <>
                    <img src={`data:${mimeType};base64,${base64Image}`} className="h-full w-full object-cover rounded-2xl opacity-60" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <Check className="text-[#c0a080] mb-2" size={32} />
                      <span className="text-xs font-bold text-white uppercase">Photo Selected</span>
                    </div>
                  </>
                ) : (
                  <>
                    <Upload className="text-gray-500 mb-3" size={32} />
                    <span className="text-sm text-gray-500">JPG, PNG (Max 5MB)</span>
                  </>
                )}
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-[#c0a080] mb-3 uppercase tracking-wider">
                2. Describe the Style
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={t.placeholder}
                className="w-full bg-[#0f1412] border border-white/10 rounded-2xl p-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#c0a080]/50 min-h-[100px]"
              />
            </div>

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-sm">
                <AlertCircle size={18} />
                {error}
              </div>
            )}

            <button
              onClick={handleVisualize}
              disabled={isLoading || (!prompt.trim() && !base64Image)}
              className="w-full py-4 bg-[#c0a080] text-[#0f1412] rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[#d4b595] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-[#c0a080]/20"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  {t.loading}
                </>
              ) : (
                <>
                  <RefreshCw size={20} />
                  {t.generate}
                </>
              )}
            </button>
          </div>
        </div>

        {/* Result Area */}
        <div className="relative h-[400px] md:h-full min-h-[400px]">
          {resultImage ? (
            <div className="h-full w-full bg-[#161d1b] border border-white/10 rounded-3xl p-4 flex flex-col animate-in fade-in zoom-in duration-500">
              <div className="flex-grow relative rounded-2xl overflow-hidden mb-4">
                <img src={resultImage} alt="Generated Look" className="w-full h-full object-cover" />
              </div>
              <div className="text-center">
                <h4 className="text-[#c0a080] font-serif font-bold text-lg mb-2">{t.result}</h4>
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-4">AI Generated Approximation</p>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setResultImage(null)}
                    className="flex-1 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all"
                  >
                    {t.back}
                  </button>
                  <a 
                    href={resultImage} 
                    download="iron-ember-style.png"
                    className="flex-1 py-2 rounded-xl bg-[#c0a080] text-[#0f1412] text-xs font-bold uppercase tracking-widest text-center"
                  >
                    Save
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full w-full bg-[#161d1b]/50 border-2 border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center text-center p-8">
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                <Camera size={40} className="text-gray-600" />
              </div>
              <p className="text-gray-500 font-medium italic">
                {isLoading ? t.loading : "Submit your details to see the magic..."}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-16 bg-[#c0a080]/5 border border-[#c0a080]/20 rounded-3xl p-8 text-center">
        <h4 className="text-white font-bold mb-2">How it works</h4>
        <p className="text-sm text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Our AI uses advanced latent diffusion models to imagine you with different grooming styles. 
          While incredibly powerful, please treat these as approximations. 
          Bring your favorite generation to the shop for a consultation with your barber!
        </p>
      </div>
    </div>
  );
};

export default Visualizer;
