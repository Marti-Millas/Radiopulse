import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact,
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { heartOutline, pulseOutline, radioOutline } from 'ionicons/icons';
import { Navigate, Route, Routes } from 'react-router-dom';

import ExplorePage from './pages/ExplorePage';
import FavoritesPage from './pages/FavoritesPage';
import StationDetailPage from './pages/StationDetailPage';
import StatusPage from './pages/StatusPage';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

import './theme/variables.css';

setupIonicReact();

export default function App() {
  return (
    <IonApp>
      <IonReactRouter>
        <IonTabs>
          <IonRouterOutlet>
            <Routes>
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/station/:id" element={<StationDetailPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="/status" element={<StatusPage />} />
              <Route path="/" element={<Navigate to="/explore" replace />} />
              <Route path="*" element={<Navigate to="/explore" replace />} />
            </Routes>
          </IonRouterOutlet>

          <IonTabBar slot="bottom">
            <IonTabButton tab="explore" href="/explore">
              <IonIcon icon={radioOutline} />
              <IonLabel>Explorar</IonLabel>
            </IonTabButton>
            <IonTabButton tab="favorites" href="/favorites">
              <IonIcon icon={heartOutline} />
              <IonLabel>Favorits</IonLabel>
            </IonTabButton>
            <IonTabButton tab="status" href="/status">
              <IonIcon icon={pulseOutline} />
              <IonLabel>Estat</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>
      </IonReactRouter>
    </IonApp>
  );
}