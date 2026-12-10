import { useEffect, useState } from 'react';
import {
  IonBadge,
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonPage,
} from '@ionic/react';
import { Network, type ConnectionStatus } from '@capacitor/network';
import AppHeader from '../components/AppHeader';

export default function StatusPage() {
  const [status, setStatus] = useState<ConnectionStatus>({
    connected: true,
    connectionType: 'unknown',
  });
  const [errorMsg, setErrorMsg] = useState('');

  const refreshNetworkStatus = async () => {
    setErrorMsg('');
    try {
      const current = await Network.getStatus();
      setStatus(current);
    } catch {
      setErrorMsg('No s’ha pogut consultar l’estat de la xarxa.');
    }
  };

  useEffect(() => {
    void refreshNetworkStatus();

    let listenerHandle: { remove: () => Promise<void> } | undefined;

    Network.addListener('networkStatusChange', (nextStatus) => {
      setStatus(nextStatus);
    })
      .then((handle) => {
        listenerHandle = handle;
      })
      .catch(() => {
        setErrorMsg('No s’ha pogut activar l’escolta de canvis de xarxa.');
      });

    return () => {
      if (listenerHandle) {
        void listenerHandle.remove();
      }
    };
  }, []);

  return (
    <IonPage>
      <AppHeader title="RadioPulse · Estat i Xarxa" />
      <IonContent className="ion-padding">
        <div className="page-shell">
          <IonCard className="section-card">
            <IonCardHeader>
              <IonCardTitle>Connexió del dispositiu</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <p>
                <strong>Estat:</strong>{' '}
                <IonBadge color={status.connected ? 'success' : 'danger'}>
                  {status.connected ? 'Connectat' : 'Sense connexió'}
                </IonBadge>
              </p>
              <p>
                <strong>Tipus de xarxa:</strong> {status.connectionType}
              </p>
              {errorMsg && <p>{errorMsg}</p>}
              <p>
                Si no tens connexió a internet, pots continuar consultant els teus favorits
                guardats i les fotos associades.
              </p>
              <IonButton expand="block" onClick={() => void refreshNetworkStatus()}>
                Comprovar connexió ara
              </IonButton>
            </IonCardContent>
          </IonCard>

          <IonCard className="section-card">
            <IonCardHeader>
              <IonCardTitle>Sobre RadioPulse</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <p>
                Aplicació de consulta d’emissores de ràdio amb Ionic React, Capacitor i
                Radio Browser API.
              </p>
              <p>
                <strong>Plugins natius integrats:</strong> Network, Camera i Haptics.
              </p>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
}