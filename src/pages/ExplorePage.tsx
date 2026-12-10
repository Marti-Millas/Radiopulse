import { useCallback, useEffect, useState } from 'react';
import {
  IonBadge,
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonChip,
  IonContent,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonSearchbar,
  IonSpinner,
  IonText,
} from '@ionic/react';
import { useNavigate } from 'react-router-dom';
import AppHeader from '../components/AppHeader';
import { searchRadioStations } from '../services/radioService';
import type { RadioStation } from '../types/station';

const QUICK_TAGS = ['', 'news', 'pop', 'rock', 'jazz', 'electronic'];

export default function ExplorePage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [stations, setStations] = useState<RadioStation[]>([]);
  const [loading, setLoading] = useState(false);
  const [warning, setWarning] = useState('');
  const [error, setError] = useState('');

  const loadStations = useCallback(async (searchText: string, tag: string) => {
    setLoading(true);
    setError('');
    try {
      const result = await searchRadioStations(searchText, tag);
      setStations(result.stations);
      setWarning(result.warning ?? '');
    } catch {
      setError('No s’han pogut carregar les emissores.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadStations('', '');
  }, [loadStations]);

  const handleOpenDetail = (station: RadioStation) => {
    navigate(`/station/${encodeURIComponent(station.stationuuid)}`, {
      state: { station },
    });
  };

  return (
    <IonPage>
      <AppHeader title="RadioPulse · Explorar" />
      <IonContent className="ion-padding">
        <div className="page-shell">
          <IonCard className="section-card">
            <IonCardHeader>
              <IonCardTitle>Descobreix emissores en directe</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <IonSearchbar
                value={query}
                placeholder="Cerca per nom (ex. Catalunya, BBC, Jazz...)"
                onIonInput={(e) => setQuery(e.detail.value ?? '')}
              />

              <div className="ion-margin-vertical">
                {QUICK_TAGS.map((tag) => (
                  <IonChip
                    key={tag || 'all'}
                    color={selectedTag === tag ? 'primary' : 'medium'}
                    outline={selectedTag !== tag}
                    onClick={() => {
                      setSelectedTag(tag);
                      void loadStations(query, tag);
                    }}
                  >
                    <IonLabel>{tag === '' ? 'Totes' : tag.toUpperCase()}</IonLabel>
                  </IonChip>
                ))}
              </div>

              <IonButton
                expand="block"
                onClick={() => void loadStations(query, selectedTag)}
                disabled={loading}
              >
                {loading ? <IonSpinner name="crescent" /> : 'Cercar emissores'}
              </IonButton>

              {warning && (
                <p className="ion-margin-top">
                  <IonBadge color="warning">AVÍS</IonBadge> {warning}
                </p>
              )}
              {error && (
                <IonText color="danger">
                  <p>{error}</p>
                </IonText>
              )}
            </IonCardContent>
          </IonCard>

          {loading && stations.length === 0 ? (
            <div className="ion-text-center ion-padding">
              <IonSpinner name="crescent" />
              <p>Carregant emissores...</p>
            </div>
          ) : (
            <IonList>
              {stations.length === 0 && !loading ? (
                <IonItem>
                  <IonLabel>No s’han trobat emissores amb aquest filtre.</IonLabel>
                </IonItem>
              ) : (
                stations.map((station) => (
                  <IonItem
                    key={station.stationuuid}
                    button
                    detail
                    onClick={() => handleOpenDetail(station)}
                  >
                    <IonLabel>
                      <h2>{station.name}</h2>
                      <p>
                        {station.country} ·{' '}
                        {station.bitrate > 0 ? `${station.bitrate} kbps` : 'Stream'}
                      </p>
                      {station.tags && <p>{station.tags}</p>}
                    </IonLabel>
                  </IonItem>
                ))
              )}
            </IonList>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
}