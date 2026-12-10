# RadioPulse

Aplicació mòbil híbrida desenvolupada amb **Ionic React**, **TypeScript** i **Capacitor** per descobrir, escoltar i gestionar emissores de ràdio en directe d'arreu del món, amb suport per a consulta sense connexió i personalització visual mitjançant la càmera del dispositiu.

## Objectiu de l'aplicació

Oferir una experiència mòbil clara i funcional per cercar emissores de ràdio per nom o categoria, consultar-ne les dades i escoltar l'emissió en directe. L'usuari pot desar les seves emissores preferides localment, associar-hi una foto capturada amb el dispositiu i comprovar l'estat de la xarxa en temps real per continuar consultant els seus favorits fins i tot en mode avió o sense connexió.

## API externa utilitzada

- **Radio Browser API** (`https://de1.api.radio-browser.info/json/stations/search`)
  - **Consum asíncron:** Utilitza `CapacitorHttp.get` en entorn natiu Android (`Capacitor.isNativePlatform()`) i `fetch` en navegador web.
  - **Interacció:** Cerca per text, filtratge ràpid per etiquetes (`NEWS`, `POP`, `ROCK`, `JAZZ`, `ELECTRONIC`), vista de detall amb reproductor d'àudio i gestió de favorits.
  - **Gestió d'estat, errors i contingència:** Mostra indicadors de càrrega (`IonSpinner`), missatges d'error visibles i un *fallback* automàtic amb emissores de prova (`Catalunya Ràdio`, `RAC1`, `BBC World Service`) quan no hi ha connexió o el servidor no respon.

## Funcionalitats principals

- **Explorar (`/explore`):** Cerca d'emissores en directe per nom, filtres per etiqueta, informació de país, qualitat (`kbps`) i etiquetes, amb avís visible si s'activen les emissores de prova.
- **Detall d'emissora (`/station/:id`):** Fitxa completa de l'emissora, reproductor d'àudio en directe i botó per afegir o treure de favorits.
- **Favorits (`/favorites`):** Llistat persistent en emmagatzematge local (`localStorage`) de les emissores guardades, amb opció per fer o canviar una foto amb la càmera, treure la foto, eliminar l'emissora de favorits i veure la data en què es va guardar.
- **Estat i Xarxa (`/status`):** Consulta de l'estat de connexió (`Connectat` / `Sense connexió`), tipus de xarxa, escolta en directe de canvis de xarxa i comprovació manual.

## Plugins Capacitor utilitzats

- **`@capacitor/camera`:** Permet fer o canviar una foto des de la pestanya *Favorits* per associar-la a una emissora guardada, gestionant cancel·lacions, permisos denegats o indisponibilitat sense trencar l'app.
- **`@capacitor/network`:** Consulta l'estat de la xarxa i escolta canvis de connectivitat (`networkStatusChange`) a la pestanya *Estat*.
- **`@capacitor/haptics`:** Afegeix resposta tàctil (`Haptics.impact`) en afegir o eliminar emissores de favorits.

## Estructura del projecte

    radiopulse/
    ├── android/
    ├── docs/
    │   ├── screenshots/
    │   ├── REGLES_I_EQUIP.md
    │   └── SEGUIMENT.md
    ├── src/
    │   ├── components/
    │   │   └── AppHeader.tsx
    │   ├── pages/
    │   │   ├── ExplorePage.tsx
    │   │   ├── StationDetailPage.tsx
    │   │   ├── FavoritesPage.tsx
    │   │   └── StatusPage.tsx
    │   ├── services/
    │   │   ├── favoritesService.ts
    │   │   └── radioService.ts
    │   ├── theme/
    │   │   └── variables.css
    │   ├── types/
    │   │   └── station.ts
    │   ├── App.tsx
    │   └── main.tsx
    ├── package.json
    └── README.md

## Instruccions per executar el projecte

1. Clonar o obrir el repositori i entrar a la carpeta del projecte:

       cd radiopulse

2. Instal·lar les dependències:

       npm install

3. Executar l'aplicació en mode desenvolupament web:

       npm run dev

## Instruccions per compilar i obrir a Android

1. Compilar els recursos web:

       npm run build

2. Sincronitzar amb Android:

       npx cap sync android

3. Obrir a Android Studio:

       npx cap open android

4. Des d'Android Studio, executar amb **Run (`▶`)** o generar l'APK des de **Build > Build App(s) / APK(s) > Build APK(s)** (`android/app/build/outputs/apk/debug/app-debug.apk`).

## Captures de pantalla

| Explorar | Detall (sense guardar) | Detall (guardat) |
| :---: | :---: | :---: |
| ![Explorar](docs/screenshots/01-explorar.png) | ![Detall sense guardar](docs/screenshots/02-detall-guardar.png) | ![Detall guardat](docs/screenshots/03-detall-guardat.png) |

| Favorits (sense foto) | Favorits (amb foto) | Estat i Xarxa |
| :---: | :---: | :---: |
| ![Favorits sense foto](docs/screenshots/04-favorits-sense-foto.png) | ![Favorits amb foto](docs/screenshots/05-favorits-amb-foto.png) | ![Estat i Xarxa](docs/screenshots/06-estat-xarxa.png) |