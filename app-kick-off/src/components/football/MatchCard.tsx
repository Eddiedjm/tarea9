import React from "react";
import {
  IonCard,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol,
  IonText,
  IonNote,
  IonChip,
  IonLabel,
  IonAvatar,
  IonIcon,
} from "@ionic/react";
import { timeOutline } from "ionicons/icons";
import { SportsEvent } from "../../services/football.service";

interface Props {
  match: SportsEvent;
}

function formatDate(dateStr: string): string {
  try {
    if (!dateStr) return "";
    const [year, month, day] = dateStr.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString("es", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
  } catch {
    return dateStr;
  }
}

function formatTime(timeStr: string): string {
  if (!timeStr) return "";
  return timeStr.substring(0, 5);
}

export function MatchCard({ match }: Props) {
  const hasScore = match.homeScore !== null && match.awayScore !== null;

  return (
    <IonCard style={{ margin: "0 0 12px 0" }}>
      <IonCardContent style={{ padding: "12px 16px" }}>
        {/* Header: Liga + Fecha */}
        <IonRow
          className="ion-align-items-center"
          style={{ marginBottom: "12px" }}
        >
          <IonNote style={{ fontSize: "12px" }}>
            {match.league} · {formatDate(match.date)}
          </IonNote>
        </IonRow>

        {/* Equipos y marcador */}
        <IonGrid style={{ padding: 0 }}>
          <IonRow className="ion-align-items-center">
            {/* Equipo Local */}
            <IonCol
              style={{
                textAlign: "center",
                padding: "0 4px",
              }}
            >
              {match.homeTeamBadge ? (
                <IonAvatar
                  style={{
                    width: "36px",
                    height: "36px",
                    margin: "0 auto 6px",
                    overflow: "visible",
                  }}
                >
                  <img
                    src={match.homeTeamBadge}
                    alt={match.homeTeam}
                    style={{ objectFit: "contain" }}
                  />
                </IonAvatar>
              ) : null}
              <IonText
                style={{
                  fontWeight: "600",
                  fontSize: "13px",
                  display: "block",
                  lineHeight: "1.2",
                }}
              >
                {match.homeTeam}
              </IonText>
            </IonCol>

            {/* Marcador / Hora */}
            <IonCol
              size="auto"
              style={{
                textAlign: "center",
                minWidth: "80px",
                padding: "0 8px",
              }}
            >
              {hasScore ? (
                <IonText
                  color="dark"
                  style={{
                    fontWeight: "700",
                    fontSize: "24px",
                    display: "block",
                    letterSpacing: "2px",
                  }}
                >
                  {match.homeScore} - {match.awayScore}
                </IonText>
              ) : (
                <>
                  <IonText
                    color="primary"
                    style={{
                      fontWeight: "600",
                      fontSize: "18px",
                      display: "block",
                    }}
                  >
                    {formatTime(match.time) || "vs"}
                  </IonText>
                  <IonNote style={{ fontSize: "11px" }}>
                    <IonIcon
                      icon={timeOutline}
                      style={{
                        fontSize: "11px",
                        verticalAlign: "middle",
                        marginRight: "2px",
                      }}
                    />
                    Hora por definir
                  </IonNote>
                </>
              )}
            </IonCol>

            {/* Equipo Visitante */}
            <IonCol
              style={{
                textAlign: "center",
                padding: "0 4px",
              }}
            >
              {match.awayTeamBadge ? (
                <IonAvatar
                  style={{
                    width: "36px",
                    height: "36px",
                    margin: "0 auto 6px",
                    overflow: "visible",
                  }}
                >
                  <img
                    src={match.awayTeamBadge}
                    alt={match.awayTeam}
                    style={{ objectFit: "contain" }}
                  />
                </IonAvatar>
              ) : null}
              <IonText
                style={{
                  fontWeight: "600",
                  fontSize: "13px",
                  display: "block",
                  lineHeight: "1.2",
                }}
              >
                {match.awayTeam}
              </IonText>
            </IonCol>
          </IonRow>
        </IonGrid>

        {/* Thumbnail del partido */}
        {match.thumb && (
          <div style={{ marginTop: "12px", borderRadius: "8px", overflow: "hidden" }}>
            <img
              src={match.thumb}
              alt={match.event}
              style={{ width: "100%", height: "120px", objectFit: "cover" }}
            />
          </div>
        )}
      </IonCardContent>
    </IonCard>
  );
}
