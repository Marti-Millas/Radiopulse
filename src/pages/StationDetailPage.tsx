import { useEffect, useState } from 'react';
import {
  IonBadge,
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonIcon,
  IonPage,
  IonText,
} from '@ionic/react';
import { heart, heartOutline } from 'ionicons/icons';
import { useLocation, useParams } from 'react-router-dom';
import AppHeader from '../components/AppHeader';
import {
  getFavorites,
  isFavoriteStation,
  toggleFavoriteStation,
} from '../services/favoritesService';
import type { RadioStation } from '../types/station';

export default function StationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const stateStation = (location.state as { station?: RadioStation } | null)?.station;

  const [station, setStation] = useState<RadioStation | null>(stateStation ?? null);
  const [favorite, setFavorite] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (stateStation) {
      setStation(stateStation);
      setFavorite(isFavoriteStation(stateStation.stationuuid));
      return;
    }

    if (id) {
      const decodedId = decodeURIComponent(id);
      const saved = getFavorites().find((f) => f.station.stationuuid === decodedId);
      if (saved) {
        setStation(saved.station);
        setFavorite(true);
      }
    }
  }, [id, stateStation]);

  const handleToggleFavorite = async () => {
    if (!station) return;
    const nowFav = await toggleFavoriteStation(station);
    setFavorite(nowFav);
    setStatusMessage(
      nowFav ? 'Emissora guardada a favorits.' : 'Emissora eliminada de favorits.'
    );
  };

  return (
    <IonPage>
      <AppHeader backHref="/explore" title="Detall d’emissora" />
      <IonContent className="ion-padding">
        <div className="page-shell">
          {!station ? (
            <IonCard className="section-card">
              <IonCardContent>
                <p>No s’ha trobat la informació de l’emissora seleccionada.</p>
                <IonButton routerLink="/explore" expand="block">
                  Tornar a explorar
                </IonButton>
              </IonCardContent>
            </IonCard>
          ) : (
            <IonCard className="section-card">
              <IonCardHeader>
                <IonCardTitle>{station.name}</IonCardTitle>
              </IonCardHeader>
              <IonCardContent>
                <p>
                  <strong>País:</strong> {station.country || 'Desconegut'}
                </p>
                <p>
                  <strong>Idioma:</strong> {station.language || 'No especificat'}
                </p>
                <p>
                  <strong>Qualitat:</strong>{' '}
                  <IonBadge color="secondary">
                    {station.bitrate > 0 ? `${station.bitrate} kbps` : 'Estàndard'}
                  </IonBadge>
                </p>
                {station.tags && (
                  <p>
                    <strong>Etiquetes:</strong> {station.tags}
                  </p>
                )}

                {station.urlResolved && (
                  <div className="ion-margin-vertical">
                    <p>
                      <strong>Escoltar en directe:</strong>
                    </p>
                    <audio controls src={station.urlResolved} style={{ width: '100%' }}>
                      El teu navegador no suporta àudio HTML5.
                    </audio>
                  </div>
                )}

                <IonButton
                  expand="block"
                  color={favorite ? 'danger' : 'primary'}
                  onClick={() => void handleToggleFavorite()}
                >
                  <IonIcon slot="start" icon={favorite ? heart : heartOutline} />
                  {favorite ? 'Treure de favorits' : 'Guardar a favorits'}
                </IonButton>

                {statusMessage && (
                  <IonText color="success">
                    <p className="ion-margin-top">{statusMessage}</p>
                  </IonText>
                )}
              </IonCardContent>
            </IonCard>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
}