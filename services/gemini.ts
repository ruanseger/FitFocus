
import { GoogleGenAI } from "@google/genai";
import { UserData } from "../types";

export async function getFitnessAdvice(userData: UserData): Promise<string> {
  // Fix: Initializing GoogleGenAI correctly using named parameter with process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const entriesCount = Object.keys(userData.entries).length;
  if (entriesCount === 0) {
    return "Comece a registrar suas atividades para que eu possa te dar conselhos personalizados!";
  }

  const recentEntries = Object.values(userData.entries)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 15);

  const summary = recentEntries.map(e => {
    const activities = e.activities.map(a => `${a.type} (${a.duration}min, ${a.intensity})`).join(', ');
    return `- ${e.date}: ${activities || 'Nenhum exercício'}. Humor: ${e.mood || 'N/A'}. Água: ${e.waterIntake}L.`;
  }).join('\n');

  const prompt = `
    Analise o meu progresso fitness dos últimos 15 dias e me dê um feedback motivador e científico.
    Meu objetivo semanal é de ${userData.goals.weeklyWorkouts} treinos e beber ${userData.goals.dailyWater}L de água por dia.
    
    Meus dados recentes:
    ${summary}
    
    Por favor, forneça:
    1. Uma breve análise do meu ritmo.
    2. Duas dicas práticas para melhorar meu desempenho ou bem-estar (baseado no meu humor e hidratação).
    3. Uma frase de motivação curta.
    
    Responda de forma amigável, em português, usando Markdown para formatação. Seja conciso.
  `;

  try {
    // Fix: Using correct model name and direct text prompt in contents
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    // Fix: Accessing .text as a property, not a method
    return response.text || "Não consegui gerar conselhos no momento.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Desculpe, tive um problema ao analisar seus dados. Tente novamente mais tarde.";
  }
}
