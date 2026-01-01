
import React, { useState, useEffect, useMemo } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, startOfWeek, endOfWeek, isSameMonth, isSameDay, addMonths, subMonths, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Plus, ChevronLeft, ChevronRight, BarChart3, Calendar as CalendarIcon, Target, BrainCircuit, Sparkles } from 'lucide-react';
import { UserData, DayEntry, Activity } from './types';
import Calendar from './components/Calendar';
import Dashboard from './components/Dashboard';
import EntryModal from './components/EntryModal';
import AIInsights from './components/AIInsights';

const STORAGE_KEY = 'fitfocus_data';

const initialData: UserData = {
  entries: {},
  goals: {
    weeklyWorkouts: 4,
    dailyWater: 2.5
  }
};

const App: React.FC = () => {
  const [userData, setUserData] = useState<UserData>(initialData);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [view, setView] = useState<'calendar' | 'dashboard' | 'insights'>('calendar');

  // Load data
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setUserData(JSON.parse(saved));
      } catch (e) {
        console.error("Erro ao carregar dados", e);
      }
    }
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
  }, [userData]);

  const handleUpdateEntry = (entry: DayEntry) => {
    setUserData(prev => ({
      ...prev,
      entries: {
        ...prev.entries,
        [entry.date]: entry
      }
    }));
    setSelectedDay(null);
  };

  const streakCount = useMemo(() => {
    let count = 0;
    const today = new Date();
    let current = today;
    
    while (true) {
      const dateStr = format(current, 'yyyy-MM-dd');
      const entry = userData.entries[dateStr];
      if (entry && entry.activities.length > 0) {
        count++;
        current = new Date(current.getTime() - 86400000);
      } else {
        break;
      }
    }
    return count;
  }, [userData.entries]);

  return (
    <div className="min-h-screen pb-24 md:pb-8 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-4 py-4 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Sparkles className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">FitFocus</h1>
          </div>

          <div className="flex items-center gap-4">
             <div className="hidden sm:flex items-center gap-2 bg-indigo-50 px-3 py-1.5 rounded-full text-indigo-700 font-medium text-sm">
                <Target className="w-4 h-4" />
                <span>Sequência: {streakCount} dias</span>
             </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full p-4">
        {view === 'calendar' && (
          <Calendar 
            currentDate={currentDate} 
            setCurrentDate={setCurrentDate} 
            entries={userData.entries}
            onDayClick={(date) => setSelectedDay(date)}
          />
        )}
        {view === 'dashboard' && (
          <Dashboard userData={userData} />
        )}
        {view === 'insights' && (
          <AIInsights userData={userData} />
        )}
      </main>

      {/* Navigation Bar (Mobile Sticky) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 py-3 px-6 md:sticky md:bottom-auto md:top-24 md:border-none md:bg-transparent md:mx-auto md:max-w-xs md:mt-4 z-10">
        <div className="flex justify-around items-center bg-white md:shadow-lg md:rounded-full md:px-8 md:py-4">
          <button 
            onClick={() => setView('calendar')}
            className={`flex flex-col items-center gap-1 ${view === 'calendar' ? 'text-indigo-600' : 'text-slate-400'}`}
          >
            <CalendarIcon className="w-6 h-6" />
            <span className="text-[10px] font-medium uppercase">Agenda</span>
          </button>
          
          <button 
            onClick={() => setView('dashboard')}
            className={`flex flex-col items-center gap-1 ${view === 'dashboard' ? 'text-indigo-600' : 'text-slate-400'}`}
          >
            <BarChart3 className="w-6 h-6" />
            <span className="text-[10px] font-medium uppercase">Stats</span>
          </button>

          <button 
            onClick={() => setView('insights')}
            className={`flex flex-col items-center gap-1 ${view === 'insights' ? 'text-indigo-600' : 'text-slate-400'}`}
          >
            <BrainCircuit className="w-6 h-6" />
            <span className="text-[10px] font-medium uppercase">IA Coach</span>
          </button>
        </div>
      </nav>

      {/* Entry Modal */}
      {selectedDay && (
        <EntryModal 
          date={selectedDay} 
          entry={userData.entries[format(selectedDay, 'yyyy-MM-dd')]}
          onClose={() => setSelectedDay(null)}
          onSave={handleUpdateEntry}
        />
      )}
    </div>
  );
};

export default App;
