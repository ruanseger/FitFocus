
import React from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, startOfWeek, endOfWeek, isSameMonth, isSameDay, addMonths, subMonths, isToday } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Activity as ActivityIcon } from 'lucide-react';
import { DayEntry } from '../types';
import { ACTIVITY_COLORS, WEEK_DAYS } from '../constants';

interface CalendarProps {
  currentDate: Date;
  setCurrentDate: (date: Date) => void;
  entries: Record<string, DayEntry>;
  onDayClick: (date: Date) => void;
}

const Calendar: React.FC<CalendarProps> = ({ currentDate, setCurrentDate, entries, onDayClick }) => {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const calendarDays = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const resetToToday = () => setCurrentDate(new Date());

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Calendar Header */}
      <div className="p-4 flex items-center justify-between border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-800 capitalize">
            {format(currentDate, 'MMMM yyyy', { locale: ptBR })}
          </h2>
        </div>
        <div className="flex items-center gap-1">
          <button 
            onClick={resetToToday}
            className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-md transition-colors"
          >
            Hoje
          </button>
          <div className="flex gap-1 ml-2">
            <button onClick={prevMonth} className="p-2 hover:bg-slate-50 rounded-full text-slate-600 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={nextMonth} className="p-2 hover:bg-slate-50 rounded-full text-slate-600 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Week Days Header */}
      <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50/50">
        {WEEK_DAYS.map(day => (
          <div key={day} className="py-2 text-center text-xs font-semibold text-slate-400 uppercase tracking-wider">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7">
        {calendarDays.map((day, idx) => {
          const dateStr = format(day, 'yyyy-MM-dd');
          const entry = entries[dateStr];
          const isCurrentMonth = isSameMonth(day, monthStart);
          const hasActivities = entry && entry.activities.length > 0;

          return (
            <div 
              key={day.toString()}
              onClick={() => onDayClick(day)}
              className={`
                min-h-[100px] md:min-h-[120px] p-2 border-b border-r border-slate-100 cursor-pointer transition-all hover:bg-indigo-50/30
                ${!isCurrentMonth ? 'bg-slate-50/50 text-slate-300' : 'text-slate-700'}
                ${idx % 7 === 6 ? 'border-r-0' : ''}
              `}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`
                  inline-flex items-center justify-center w-7 h-7 text-sm font-medium rounded-full
                  ${isToday(day) ? 'bg-indigo-600 text-white' : ''}
                `}>
                  {format(day, 'd')}
                </span>
                {entry?.mood && (
                    <span className="text-xs" title={`Humor: ${entry.mood}`}>
                        {entry.mood === 'Feliz' && '😊'}
                        {entry.mood === 'Incrível' && '🤩'}
                        {entry.mood === 'Neutro' && '😐'}
                        {entry.mood === 'Triste' && '😔'}
                        {entry.mood === 'Péssimo' && '😫'}
                    </span>
                )}
              </div>

              <div className="space-y-1">
                {entry?.activities?.slice(0, 3).map((act, i) => (
                  <div 
                    key={act.id} 
                    className={`text-[10px] px-1.5 py-0.5 rounded border truncate ${ACTIVITY_COLORS[act.type]}`}
                  >
                    {act.type}
                  </div>
                ))}
                {entry?.activities && entry.activities.length > 3 && (
                  <div className="text-[10px] text-slate-400 pl-1">
                    +{entry.activities.length - 3} mais
                  </div>
                )}
              </div>

              {entry?.waterIntake && entry.waterIntake > 0 && (
                 <div className="mt-auto pt-1 flex gap-0.5">
                    {Array.from({ length: Math.min(Math.floor(entry.waterIntake * 2), 5) }).map((_, i) => (
                        <div key={i} className="w-1 h-1 bg-cyan-400 rounded-full"></div>
                    ))}
                 </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;
