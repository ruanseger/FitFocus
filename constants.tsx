
import React from 'react';
import { Dumbbell, Footprints, Bike, Waves, Zap, Heart, User, Timer } from 'lucide-react';
import { ActivityType } from './types';

export const ACTIVITY_ICONS: Record<ActivityType, React.ReactNode> = {
  'Academia': <Dumbbell className="w-4 h-4" />,
  'Corrida': <Zap className="w-4 h-4" />,
  'Caminhada': <Footprints className="w-4 h-4" />,
  'Bicicleta': <Bike className="w-4 h-4" />,
  'Natação': <Waves className="w-4 h-4" />,
  'Yoga': <Heart className="w-4 h-4" />,
  'Esportes': <User className="w-4 h-4" />,
  'Outro': <Timer className="w-4 h-4" />,
};

export const ACTIVITY_COLORS: Record<ActivityType, string> = {
  'Academia': 'bg-blue-100 text-blue-700 border-blue-200',
  'Corrida': 'bg-orange-100 text-orange-700 border-orange-200',
  'Caminhada': 'bg-emerald-100 text-emerald-700 border-emerald-200',
  'Bicicleta': 'bg-indigo-100 text-indigo-700 border-indigo-200',
  'Natação': 'bg-cyan-100 text-cyan-700 border-cyan-200',
  'Yoga': 'bg-purple-100 text-purple-700 border-purple-200',
  'Esportes': 'bg-rose-100 text-rose-700 border-rose-200',
  'Outro': 'bg-slate-100 text-slate-700 border-slate-200',
};

export const MONTH_NAMES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

export const WEEK_DAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
