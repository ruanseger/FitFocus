
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { UserData, ActivityType, DayEntry } from '../types';
import { ACTIVITY_COLORS } from '../constants';

interface DashboardProps {
  userData: UserData;
}

const Dashboard: React.FC<DashboardProps> = ({ userData }) => {
  // Fix: Explicitly type the entries array to resolve 'unknown' property access errors
  const entries = Object.values(userData.entries) as DayEntry[];

  const stats = useMemo(() => {
    const activityCounts: Record<ActivityType, number> = {} as any;
    const weeklyProgress = Array(7).fill(0); // Sun-Sat
    let totalMinutes = 0;
    let totalWater = 0;

    entries.forEach(entry => {
      // Fix: Properties now accessible as entries is typed as DayEntry[]
      totalWater += entry.waterIntake || 0;
      entry.activities.forEach(act => {
        activityCounts[act.type] = (activityCounts[act.type] || 0) + 1;
        totalMinutes += act.duration;
      });
    });

    return {
      activityCounts: Object.entries(activityCounts).map(([name, value]) => ({ name, value })),
      totalMinutes,
      avgWater: entries.length ? totalWater / entries.length : 0,
      // Fix: Accessing activities on DayEntry now correctly typed for the filter operation
      totalWorkouts: entries.filter(e => e.activities.length > 0).length
    };
  }, [entries]);

  const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Treinos</p>
          <p className="text-2xl font-black text-slate-800">{stats.totalWorkouts}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Minutos Ativos</p>
          <p className="text-2xl font-black text-slate-800">{stats.totalMinutes}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Água (Média)</p>
          <p className="text-2xl font-black text-slate-800">{stats.avgWater.toFixed(1)}L</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Dias Registrados</p>
          <p className="text-2xl font-black text-slate-800">{entries.length}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Activity Distribution Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-bold text-slate-800 mb-6 uppercase tracking-widest">Distribuição de Atividades</h3>
          <div className="h-[250px] w-full">
            {stats.activityCounts.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.activityCounts}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={10} stroke="#94a3b8" />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {stats.activityCounts.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
                <div className="h-full flex items-center justify-center text-slate-400 text-sm italic">
                    Nenhum dado para exibir ainda.
                </div>
            )}
          </div>
        </div>

        {/* Mood Distribution (Donut Chart) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-bold text-slate-800 mb-6 uppercase tracking-widest">Resumo de Humor</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={stats.activityCounts} // Reusing activity counts as placeholder for mood if needed
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {stats.activityCounts.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
                </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap justify-center gap-4 mt-2">
                {stats.activityCounts.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase">{item.name}</span>
                    </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
