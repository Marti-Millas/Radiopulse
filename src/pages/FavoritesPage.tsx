import { useCallback, useEffect, useState } from 'react';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonIcon,
  IonImg,
  IonList,
  IonPage,
  IonText,
} from '@ionic/react';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { cameraOutline, closeOutline, trashOutline } from 'ionicons/icons';
import AppHeader from '../components/AppHeader';
import {
  getFavorites,
  toggleFavoriteStation,
  updateFavoriteExtra,
} from '../services/favoritesService';
import type { FavoriteStation } from '../types/station';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<FavoriteStation[]>([]);
  const [photoError, setPhotoError] = useState('');

  const loadFavorites = useCallback(() => {
    setFavorites(getFavorites());
  }, []);

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  const handleTakePhoto = async (stationuuid: string) => {
    setPhotoError('');
    try {
      const image = await Camera.getPhoto({
        quality: 75,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera,
      });

      if (image.dataUrl) {
        updateFavoriteExtra(stationuuid, { photoDataUrl: image.dataUrl });
        loadFavorites();
      }
    } catch {
      setPhotoError(
        'No s’ha pogut capturar cap foto (permís denegat, cancel·lació o càmera no disponible).'
      );
    }
  };

  const handleRemovePhoto = (stationuuid: string) => {
    setPhotoError('');
    updateFavoriteExtra(stationuuid, { photoDataUrl: undefined });
    loadFavorites();
  };

  const handleRemoveFavorite = async (item: FavoriteStation) => {
    await toggleFavoriteStation(item.station);
    loadFavorites();
  };

  return (
    <IonPage>
      <AppHeader title="RadioPulse · Favorits" />
      <IonContent className="ion-padding">
        <div className="page-shell">
          {photoError && (
            <IonText color="danger">
              <p>{photoError}</p>
            </IonText>
          )}

          {favorites.length === 0 ? (
            <IonCard className="section-card">
              <IonCardHeader>
                <IonCardTitle>Cap emissora guardada</IonCardTitle>
              </IonCardHeader>
              <IonCardContent>
                <p>
                  Ves a la pestanya <strong>Explorar</strong>, entra a una emissora i prem{' '}
                  <strong>Guardar a favorits</strong> per veure-la aquí i associar-hi una foto.
                </p>
                <IonButton expand="block" routerLink="/explore">
                  Anar a Explorar
                </IonButton>
              </IonCardContent>
            </IonCard>
          ) : (
            <IonList>
              {favorites.map((item) => (
                <IonCard className="section-card" key={item.station.stationuuid}>
                  <IonCardHeader>
                    <div className="fav-header-row">
                      <IonCardTitle>{item.station.name}</IonCardTitle>
                      <IonButton
                        fill="clear"
                        size="small"
                        color="medium"
                        className="fav-remove-btn"
                        aria-label={`Treure ${item.station.name} de favorits`}
                        onClick={() => void handleRemoveFavorite(item)}
                      >
                        <IonIcon slot="icon-only" icon={closeOutline} />
                      </IonButton>
                    </div>
                  </IonCardHeader>

                  <IonCardContent>
                    <p>
                      {item.station.country || 'Desconegut'} ·{' '}
                      {item.station.bitrate > 0 ? `${item.station.bitrate} kbps` : 'Stream'}
                    </p>

                    {item.photoDataUrl && (
                      <div className="photo-wrapper">
                        <IonImg
                          className="preview-photo"
                          src={item.photoDataUrl}
                          alt={`Foto de ${item.station.name}`}
                        />
                      </div>
                    )}

                    <div
                      className={`photo-actions ${item.photoDataUrl ? '' : 'single-btn'}`}
                    >
                      <IonButton
                        size="small"
                        fill="outline"
                        onClick={() => void handleTakePhoto(item.station.stationuuid)}
                      >
                        <IonIcon slot="start" icon={cameraOutline} />
                        {item.photoDataUrl ? 'Canviar foto' : 'Fer foto'}
                      </IonButton>

                      {item.photoDataUrl && (
                        <IonButton
                          size="small"
                          fill="clear"
                          color="danger"
                          onClick={() => handleRemovePhoto(item.station.stationuuid)}
                        >
                          <IonIcon slot="start" icon={trashOutline} />
                          Treure foto
                        </IonButton>
                      )}
                    </div>

                    <IonText color="medium">
                      <p className="saved-date">
                        Guardat el: {new Date(item.savedAt).toLocaleDateString()}
                      </p>
                    </IonText>
                  </IonCardContent>
                </IonCard>
              ))}
            </IonList>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
}