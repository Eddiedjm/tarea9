# Documentación API de Fútbol - Kick Off

## 1. API Externa Elegida

### TheSportsDB

- **URL Base**: `https://www.thesportsdb.com/api/v1/json/3`
- **Tipo**: API REST pública (gratuita, sin API Key)
- **Datos**: Partidos recientes, próximos partidos, equipos, ligas
- **Liga implementada**: Premier League (ID: 4328)

### ESPN Soccer

- **URL Base**: `https://site.api.espn.com/apis/site/v2/sports/soccer`
- **Tipo**: API REST pública (gratuita, sin API Key)
- **Datos**: Marcadores en vivo, noticias por liga
- **Liga implementada**: Premier League (eng.1)

---

## 2. Arquitectura

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           APP MÓVIL (Ionic)                            │
│                                                                         │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌──────────┐ │
│  │   Home.tsx  │───►│ useFootball │───►│  football   │───►│ Capacitor│ │
│  │  (UI)       │    │   (Hook)    │    │  .service   │    │  Http    │ │
│  └─────────────┘    └─────────────┘    └─────────────┘    └────┬─────┘ │
└───────────────────────────────────────────────────────────────┼─────────┘
                                                                │
                                                                ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        BACKEND (Next.js)                              │
│                                                                         │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │                    RUTAS API (Públicas)                          │  │
│  │  ┌──────────────┐ ┌──────────────┐ ┌──────────┐ ┌─────────────┐  │  │
│  │  │ /api/football│ │/api/football │ │/api/footb│ │/api/football│  │  │
│  │  │   /recent    │ │  /upcoming   │ │  /news   │ │   /live     │  │  │
│  │  └──────┬───────┘ └──────┬───────┘ └────┬─────┘ └──────┬──────┘  │  │
│  └─────────┼────────────────┼──────────────┼──────────────┼────────┘  │
│            │                │              │              │           │
│            ▼                ▼              ▼              ▼           │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │              SERVICIO (football.service.js)                     │  │
│  │  • Variables de entorno                                         │  │
│  │  • Timeout (10s)                                                │  │
│  │  • Normalización de datos                                       │  │
│  │  • Manejo de errores                                            │  │
│  └─────────────────────────────┬────────────────────────────────────┘  │
└────────────────────────────────┼───────────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                     APIS EXTERNAS                                      │
│                                                                         │
│  ┌─────────────────────────┐    ┌─────────────────────────────────────┐ │
│  │      TheSportsDB       │    │            ESPN Soccer              │ │
│  │  (thesportsdb.com)     │    │     (site.api.espn.com)            │ │
│  └─────────────────────────┘    └─────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Endpoints del Backend

| Método | Endpoint                 | Descripción        | Respuesta         |
| ------ | ------------------------ | ------------------ | ----------------- |
| GET    | `/api/football/recent`   | Partidos recientes | Array de partidos |
| GET    | `/api/football/upcoming` | Próximos partidos  | Array de partidos |
| GET    | `/api/football/news`     | Noticias de fútbol | Array de noticias |
| GET    | `/api/football/live`     | Marcadores en vivo | Array de eventos  |

### Formato de Respuesta Normalizado

**Partidos:**

```
json
{
  "id": "12345",
  "event": "Manchester United vs Liverpool",
  "homeTeam": "Manchester United",
  "awayTeam": "Liverpool",
  "homeScore": 2,
  "awayScore": 1,
  "date": "2024-01-15",
  "time": "15:00:00",
  "thumb": "https://...",
  "league": "Premier League",
  "homeTeamBadge": "https://...",
  "awayTeamBadge": "https://..."
}
```

**Noticias:**

```
json
{
  "headline": "Manchester United gana el partido",
  "description": "Resumen de la noticia...",
  "published": "2024-01-15T12:00:00Z",
  "url": "https://...",
  "image": "https://..."
}
```

---

## 4. Flujo de Datos

```
1. Usuario abre la app Ionic
         │
         ▼
2. Home.tsx ejecuta useRecentMatches() (React Query)
         │
         ▼
3. Hook llama a football.service.ts
         │
         ▼
4. Service hace petición HTTP a Backend
    GET http://localhost:3000/api/football/recent
         │
         ▼
5. Backend recibe petición (sin auth requerida)
         │
         ▼
6. Backend llama a football.service.js
         │
         ▼
7. Servicio:
    a) Lee configuración de variables de entorno
    b) Hace petición a TheSportsDB con timeout
    c) Normaliza los datos
    d) Devuelve JSON estandarizado
         │
         ▼
8. Backend responde a Ionic
         │
         ▼
9. React Query cachea y retorna datos al componente
         │
         ▼
10. MatchCard/NewsCard renderiza la información
```

---

## 5. Medidas de Seguridad Implementadas

### B. Seguridad y Configuración

- ✅ **Variables de entorno**: Las URLs de las APIs externas se configuran via `process.env`
- ✅ **Timeouts**: 10 segundos para evitar conexiones infinitas
- ✅ **Manejo de errores**: Try-catch en todas las funciones

### C. Transformación y Control de Cambios

- ✅ **Normalización**: Los datos se transforman a formato propio antes de enviar al cliente
- ✅ **Validación básica**: Verificación de existencia de datos antes de retornar
- ✅ **Manejo de errores**:
  - Timeout (10s)
  - Errores de conexión
  - Códigos de error 4xx/5xx

### Configuración de Variables de Entorno

```
env
# TheSportsDB
THE_SPORTS_DB_API_URL=https://www.thesportsdb.com/api/v1/json/3
FOOTBALL_LEAGUE_ID=4328

# ESPN
ESPN_API_URL=https://site.api.espn.com/apis/site/v2/sports/soccer
ESPN_LEAGUE=eng.1
```

---

## 6. Evidencias

### Endpoints funcionando:

```
bash
# Partidos recientes
curl http://localhost:3000/api/football/recent

# Próximos partidos
curl http://localhost:3000/api/football/upcoming

# Noticias
curl http://localhost:3000/api/football/news
```

### Frontend (Ionic):

La app móvil muestra:

- **MatchCard**: Tarjetas de partidos con equipo local, equipo visitante, marcador y fecha
- **NewsCard**: Tarjetas de noticias con imagen, titular y descripción
- **Tabs**: Selector entre "Recientes" y "Próximos"

---

## 7. Conclusiones

### ✅ Requisitos Cumplidos

| Requisito | Estado | Descripción                                                      |
| --------- | ------ | ---------------------------------------------------------------- |
| A         | ✅     | Backend como intermediario entre app y APIs externas             |
| B         | ✅     | Variables de entorno configuradas, manejo de errores             |
| C         | ✅     | Transformación de datos, normalización, timeouts, manejo 4xx/5xx |
| D         | ✅     | App Ionic consume el backend y muestra datos                     |

### Beneficios de la Arquitectura

1. **Seguridad**: Las URLs de APIs externas no quedan expuestas en el cliente
2. **Control**: Si TheSportsDB o ESPN cambian su formato, solo se modifica el backend
3. **Rendimiento**: El backend puede cachear respuestas si es necesario
4. **Escalabilidad**: Fácil agregar más endpoints o cambiar de proveedor
5. **Movilidad**: La app Ionic funciona en iOS y Android con Capacitor

### Posibles Mejoras Futuras

- Agregar cacheo con Redis o similar
- Implementar rate limiting
- Agregar más ligas (La Liga, Bundesliga, etc.)
- Implementar autenticación JWT si se requieren datos de usuario
- Agregar pruebas unitarias
