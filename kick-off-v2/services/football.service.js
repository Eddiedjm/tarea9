const axios = require('axios');

// Configuración desde variables de entorno (Requisito B)
const THE_SPORTS_DB_API_URL = process.env.THE_SPORTS_DB_API_URL || 'https://www.thesportsdb.com/api/v1/json/3';
const LEAGUE_ID = process.env.FOOTBALL_LEAGUE_ID || '4328'; // Premier League por defecto

const ESPN_API_URL = process.env.ESPN_API_URL || 'https://site.api.espn.com/apis/site/v2/sports/soccer';
const ESPN_LEAGUE = process.env.ESPN_LEAGUE || 'eng.1'; // Premier League por defecto

// Timeout para evitar que la app se quede esperando (Requisito C)
const API_TIMEOUT = 10000; // 10 segundos

/**
 * Wrapper para llamadas HTTP con manejo de errores y timeout
 */
async function fetchWithTimeout(url, options = {}, timeout = API_TIMEOUT) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await axios.get(url, {
      ...options,
      signal: controller.signal,
      timeout: timeout,
    });
    return response;
  } catch (error) {
    if (error.code === 'ECONNABORTED' || error.name === 'AbortError') {
      throw new Error('Timeout: La API externa tardó demasiado en responder');
    }
    if (error.response) {
      // Error de la API externa (4xx, 5xx)
      throw new Error(`Error de la API externa: ${error.response.status} - ${error.response.statusText}`);
    }
    if (error.request) {
      // No se recibió respuesta
      throw new Error('Error de conexión: No se pudo conectar con la API externa');
    }
    throw error;
  } finally {
    clearTimeout(id);
  }
}

/**
 * Transforma los datos de TheSportsDB a formato normalizado (Requisito C)
 */
function normalizeMatch(match) {
  return {
    id: match.idEvent,
    event: match.strEvent,
    homeTeam: match.strHomeTeam,
    awayTeam: match.strAwayTeam,
    homeScore: match.intHomeScore ? parseInt(match.intHomeScore) : null,
    awayScore: match.intAwayScore ? parseInt(match.intAwayScore) : null,
    date: match.dateEvent,
    time: match.strTime,
    thumb: match.strThumb,
    league: match.strLeague,
    homeTeamBadge: match.strHomeTeamBadge,
    awayTeamBadge: match.strAwayTeamBadge,
  };
}

/**
 * Transforma los datos de ESPN News a formato normalizado (Requisito C)
 */
function normalizeNews(article) {
  return {
    headline: article.headline,
    description: article.description,
    published: article.published,
    url: article.links?.web?.href || '#',
    image: article.images?.[0]?.url || null,
  };
}

// --- TheSportsDB ---

async function getRecentMatches() {
  try {
    const response = await fetchWithTimeout(`${THE_SPORTS_DB_API_URL}/eventspastleague.php?id=${LEAGUE_ID}`);
    const events = (response.data?.events || []).slice(0, 10);
    // Transformación a formato normalizado (Requisito C)
    return events.map(normalizeMatch);
  } catch (error) {
    console.error('Error en getRecentMatches:', error.message);
    throw error;
  }
}

async function getUpcomingMatches() {
  try {
    const response = await fetchWithTimeout(`${THE_SPORTS_DB_API_URL}/eventsnextleague.php?id=${LEAGUE_ID}`);
    const events = (response.data?.events || []).slice(0, 10);
    return events.map(normalizeMatch);
  } catch (error) {
    console.error('Error en getUpcomingMatches:', error.message);
    throw error;
  }
}

// --- ESPN Soccer ---

async function getFootballNews() {
  try {
    const response = await fetchWithTimeout(`${ESPN_API_URL}/${ESPN_LEAGUE}/news`);
    const articles = (response.data?.articles || []).slice(0, 8);
    return articles.map(normalizeNews);
  } catch (error) {
    console.error('Error en getFootballNews:', error.message);
    throw error;
  }
}

async function getLiveScores() {
  try {
    const response = await fetchWithTimeout(`${ESPN_API_URL}/${ESPN_LEAGUE}/scoreboard`);
    const events = (response.data?.events || []).slice(0, 8);
    return events;
  } catch (error) {
    console.error('Error en getLiveScores:', error.message);
    throw error;
  }
}

module.exports = {
  getRecentMatches,
  getUpcomingMatches,
  getFootballNews,
  getLiveScores,
};
