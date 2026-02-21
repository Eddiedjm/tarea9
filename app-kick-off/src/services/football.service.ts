import { CapacitorHttp } from '@capacitor/core';
import { API_BASE } from '../config';

// --- Interfaces (ahora coinciden con la respuesta normalizada del backend) ---

export interface SportsEvent {
  id: string;
  event: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number | null;
  awayScore: number | null;
  date: string;
  time: string;
  thumb: string | null;
  league: string;
  homeTeamBadge?: string;
  awayTeamBadge?: string;
}

export interface EspnNewsItem {
  headline: string;
  description: string;
  published: string;
  url: string;
  image: string | null;
}


// --- API Functions ---

export async function getRecentMatches(): Promise<SportsEvent[]> {
  try {
    const response = await CapacitorHttp.get({
      url: `${API_BASE}/api/football/recent`,
    });
    return response.data || [];
  } catch (error) {
    console.error("Error fetching recent matches from backend:", error);
    return [];
  }
}

export async function getUpcomingMatches(): Promise<SportsEvent[]> {
  try {
    const response = await CapacitorHttp.get({
      url: `${API_BASE}/api/football/upcoming`,
    });
    return response.data || [];
  } catch (error) {
    console.error("Error fetching upcoming matches from backend:", error);
    return [];
  }
}

export async function getFootballNews(): Promise<EspnNewsItem[]> {
  try {
    const response = await CapacitorHttp.get({
      url: `${API_BASE}/api/football/news`,
    });
    return response.data || [];
  } catch (error) {
    console.error("Error fetching football news from backend:", error);
    return [];
  }
}

export async function getLiveScores(): Promise<any[]> {
  try {
    const response = await CapacitorHttp.get({
      url: `${API_BASE}/api/football/live`,
    });
    return response.data || [];
  } catch (error) {
    console.error("Error fetching live scores from backend:", error);
    return [];
  }
}
