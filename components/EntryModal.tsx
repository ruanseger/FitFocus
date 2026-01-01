
import React, { useState } from 'react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { X, Plus, Trash2, Droplets, Weight, Smile, MessageSquare, Save } from 'lucide-react';
import { DayEntry, Activity, ActivityType } from '../types';
import { ACTIVITY_ICONS } from '../constants';

interface EntryModalProps {
  date: Date;
  entry?: DayEntry;
  onClose: () => void;
  onSave: (entry: DayEntry) => void;
}

const EntryModal: React.FC<EntryModalProps> = ({ date, entry, onClose, onSave }) => {
  const [localEntry, setLocalEntry] = useState<DayEntry>(entry || {
    date: format(date, 'yyyy-MM-dd'),
    activities: [],
    mood: 'Neutro',
    waterIntake: 0,
    bodyWeight: undefined,
    generalNotes: ''
  });

  const addActivity = () => {
    const newActivity: Activity = {
      id: crypto.randomUUID(),
      type: 'Academia',
      duration: 30,
      intensity: 'Moderada'
    };
    setLocalEntry(prev => ({
      ...prev,
      activities: [...prev.activities, newActivity]
    }));
  };

  const removeActivity = (id: string) => {
    setLocalEntry(prev => ({
      ...prev,
      activities: prev.activities.filter(a => a.id !== id)
    }));
  };

  const updateActivity = (id: string, updates: Partial<Activity>) => {
    setLocalEntry(prev => ({
      ...prev,
      activities: prev.activities.map(a => a.id === id ? { ...a, ...updates } : a)
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-indigo-600 text-white">
          <div>
            <h3 className="font-bold text-lg">
              {format(date, "EEEE, d 'de' MMMM", { locale: ptBR })}
            </h3>
            <p className="text-indigo-100 text-xs uppercase tracking-wider font-medium">Registro Diário</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6">
          {/* Activities Section */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-slate-800 flex items-center gap-2">
                <Plus className="w-4 h-4 text-indigo-600" /> Atividades Físicas
              </h4>
              <button 
                onClick={addActivity}
                className="text-xs bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full font-bold hover:bg-indigo-100 transition-colors flex items-center gap-1"
              >
                <Plus className="w-3 h-3" /> Adicionar
              </button>
            </div>
            
            <div className="space-y-3">
              {localEntry.activities.length === 0 && (
                <div className="text-center py-6 border-2 border-dashed border-slate-100 rounded-xl text-slate-400 text-sm italic">
                  Nenhuma atividade registrada ainda.
                </div>
              )}
              {localEntry.activities.map((act) => (
                <div key={act.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <select 
                      value={act.type}
                      onChange={(e) => updateActivity(act.id, { type: e.target.value as ActivityType })}
                      className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-sm font-medium flex-1 outline-none focus:ring-2 focus:ring-indigo-200"
                    >
                      {Object.keys(ACTIVITY_ICONS).map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                    <div className="flex items-center gap-2 bg-white px-2 py-1 border border-slate-200 rounded-lg">
                      <input 
                        type="number" 
                        value={act.duration}
                        onChange={(e) => updateActivity(act.id, { duration: parseInt(e.target.value) || 0 })}
                        className="w-10 text-sm font-medium outline-none text-right"
                      />
                      <span className="text-[10px] text-slate-400 font-bold uppercase">min</span>
                    </div>
                    <button 
                      onClick={() => removeActivity(act.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex gap-2">
                    {['Leve', 'Moderada', 'Intensa'].map(level => (
                      <button
                        key={level}
                        onClick={() => updateActivity(act.id, { intensity: level as any })}
                        className={`flex-1 py-1 px-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all border ${
                          act.intensity === level 
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm' 
                          : 'bg-white text-slate-400 border-slate-200 hover:border-indigo-300'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Mood */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
                <Smile className="w-3 h-3" /> Humor do Dia
              </label>
              <select 
                value={localEntry.mood}
                onChange={(e) => setLocalEntry(prev => ({ ...prev, mood: e.target.value as any }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-100"
              >
                <option value="Incrível">Incrível 🤩</option>
                <option value="Feliz">Feliz 😊</option>
                <option value="Neutro">Neutro 😐</option>
                <option value="Triste">Triste 😔</option>
                <option value="Péssimo">Péssimo 😫</option>
              </select>
            </div>

            {/* Water */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
                <Droplets className="w-3 h-3" /> Água (Litros)
              </label>
              <div className="relative">
                <input 
                  type="number" 
                  step="0.1"
                  value={localEntry.waterIntake}
                  onChange={(e) => setLocalEntry(prev => ({ ...prev, waterIntake: parseFloat(e.target.value) || 0 }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-100"
                />
              </div>
            </div>

            {/* Weight */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
                <Weight className="w-3 h-3" /> Peso (Kg)
              </label>
              <input 
                type="number" 
                step="0.1"
                value={localEntry.bodyWeight || ''}
                onChange={(e) => setLocalEntry(prev => ({ ...prev, bodyWeight: parseFloat(e.target.value) || undefined }))}
                placeholder="Ex: 75.5"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Notes Label */}
            <div className="space-y-2 col-span-2">
              <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
                <MessageSquare className="w-3 h-3" /> Notas Gerais
              </label>
              <textarea 
                value={localEntry.generalNotes}
                onChange={(e) => setLocalEntry(prev => ({ ...prev, generalNotes: e.target.value }))}
                placeholder="Como foi o seu dia? Sentiu alguma dor? Alguma conquista?"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-100 min-h-[80px]"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
          >
            Cancelar
          </button>
          <button 
            onClick={() => onSave(localEntry)}
            className="flex-[2] px-4 py-2.5 text-sm font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" /> Salvar Registro
          </button>
        </div>
      </div>
    </div>
  );
};

export default EntryModal;
