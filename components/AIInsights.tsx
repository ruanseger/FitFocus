
import React, { useState, useEffect } from 'react';
import { BrainCircuit, Sparkles, RefreshCw, Loader2, Quote } from 'lucide-react';
import { UserData } from '../types';
import { getFitnessAdvice } from '../services/gemini';

interface AIInsightsProps {
  userData: UserData;
}

const AIInsights: React.FC<AIInsightsProps> = ({ userData }) => {
  const [advice, setAdvice] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const fetchAdvice = async () => {
    setLoading(true);
    const result = await getFitnessAdvice(userData);
    setAdvice(result);
    setLoading(false);
  };

  useEffect(() => {
    // Check if we have data to analyze
    if (Object.keys(userData.entries).length > 0) {
      fetchAdvice();
    }
  }, []);

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-8 rounded-3xl shadow-xl shadow-indigo-200 text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <BrainCircuit className="w-48 h-48" />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
              <Sparkles className="w-6 h-6 text-indigo-100" />
            </div>
            <h2 className="text-2xl font-bold">Coach de IA</h2>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 min-h-[200px] flex flex-col justify-center">
            {loading ? (
              <div className="flex flex-col items-center gap-4 py-8">
                <Loader2 className="w-10 h-10 animate-spin text-indigo-100" />
                <p className="text-indigo-100 font-medium animate-pulse">Analisando seus padrões de saúde...</p>
              </div>
            ) : advice ? (
              <div className="prose prose-invert prose-sm max-w-none">
                <div dangerouslySetInnerHTML={{ __html: advice.replace(/\n/g, '<br/>') }} />
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-indigo-100 italic mb-4">Você ainda não registrou atividades suficientes para uma análise completa.</p>
                <button 
                   onClick={fetchAdvice}
                   className="bg-white text-indigo-600 px-6 py-2 rounded-full font-bold shadow-lg hover:bg-indigo-50 transition-colors"
                >
                    Tentar Novamente
                </button>
              </div>
            )}
          </div>

          {advice && !loading && (
            <div className="mt-6 flex justify-end">
              <button 
                onClick={fetchAdvice}
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-indigo-100 hover:text-white transition-colors"
              >
                <RefreshCw className="w-3 h-3" /> Atualizar Análise
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bonus Tips Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
            <div className="bg-amber-100 p-3 rounded-xl">
                <Quote className="w-5 h-5 text-amber-600" />
            </div>
            <div>
                <h4 className="font-bold text-slate-800 text-sm mb-1 uppercase tracking-tight">Dica de Bem-Estar</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                    Dias com humor mais baixo costumam ser ótimos para atividades de baixa intensidade como caminhada ou yoga. O movimento ajuda a liberar endorfina sem sobrecarregar seu sistema.
                </p>
            </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
            <div className="bg-cyan-100 p-3 rounded-xl">
                <Quote className="w-5 h-5 text-cyan-600" />
            </div>
            <div>
                <h4 className="font-bold text-slate-800 text-sm mb-1 uppercase tracking-tight">Hidratação Inteligente</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                    Tente beber 500ml de água logo ao acordar. Isso ativa seu metabolismo e compensa a desidratação da noite, melhorando seu humor matinal.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AIInsights;
