
export type ActivityType = 'Academia' | 'Corrida' | 'Caminhada' | 'Bicicleta' | 'Natação' | 'Yoga' | 'Esportes' | 'Outro';

export interface Activity {
  id: string;
  type: ActivityType;
  duration: number; // minutes
  intensity: 'Leve' | 'Moderada' | 'Intensa';
  notes?: string;
}

export interface DayEntry {
  date: string; // YYYY-MM-DD
  activities: Activity[];
  mood?: 'Péssimo' | 'Triste' | 'Neutro' | 'Feliz' | 'Incrível';
  waterIntake?: number; // liters
  bodyWeight?: number; // kg
  generalNotes?: string;
}

export interface UserData {
  entries: Record<string, DayEntry>;
  goals: {
    weeklyWorkouts: number;
    dailyWater: number;
  };
}
