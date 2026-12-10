import {
  IonBackButton,
  IonButtons,
  IonHeader,
  IonTitle,
  IonToolbar,
} from '@ionic/react';

interface AppHeaderProps {
  title: string;
  backHref?: string;
}

export default function AppHeader({ title, backHref }: AppHeaderProps) {
  return (
    <IonHeader>
      <IonToolbar color="primary">
        {backHref && (
          <IonButtons slot="start">
            <IonBackButton defaultHref={backHref} />
          </IonButtons>
        )}
        <IonTitle>{title}</IonTitle>
      </IonToolbar>
    </IonHeader>
  );
}