# Seguiment del projecte — RadioPulse

- **Projecte:** RadioPulse (PMDM — UVic / Teknós)
- **Estat actual:** Pas 6 — Codi i funcionalitats validades a l'emulador Android i ajust visual de Favorits fet. Pendent de captures finals, APK definitiu, neteja de `gradle.properties` i entrega.
- **Entrega límit:** 10/12/2026 23:59
- **API externa:** Radio Browser API (`https://de1.api.radio-browser.info/json/stations/search`) amb fallback local (`Catalunya Ràdio`, `RAC1`, `BBC World Service`).
- **Plugins Capacitor integrats (3):** `@capacitor/network`, `@capacitor/camera`, `@capacitor/haptics`.

## Historial pas a pas

### Pas 1 — Preparació del projecte i entorn
- Creat el projecte `radiopulse` amb Ionic React + TypeScript + Capacitor a `C:\radiopulse`.
- Configurat l'entorn local amb JDK 21 (`C:\Java\jdk-21`) per compilar Android sense problemes de rutes.

### Pas 2 — Tipus de dades i servei d'API
- Creats els tipus a `src/types/station.ts` (`RadioStation` i `FavoriteStation`).
- Implementat `src/services/radioService.ts` amb `CapacitorHttp.get` en natiu i `fetch` en web, gestió d'errors i *fallback* d'emissores de prova.

### Pas 3 — Gestió de favorits i feedback hàptic
- Creat `src/services/favoritesService.ts` amb persistència a `localStorage` i feedback tàctil amb `@capacitor/haptics`.

### Pas 4 — 4 pantalles, navegació i plugins natius
- Implementades les 4 pantalles (`ExplorePage.tsx`, `StationDetailPage.tsx`, `FavoritesPage.tsx`, `StatusPage.tsx`) i el component `AppHeader.tsx`.
- Configurada la navegació per pestanyes i rutes a `src/App.tsx`, integrant `@capacitor/camera` a *Favorits* i `@capacitor/network` a *Estat*.

### Pas 5 — Compilació Android i proves a l'emulador
- Compilat el projecte Android (`BUILD SUCCESSFUL`) i provades les funcionalitats a l'emulador: cerca, filtres, detall, àudio, favorits, càmera/canvi de foto, estat de xarxa i mode avió.

### Pas 6 — Ajust visual final, documentació i tancament
- Corregit l'espaiat de `Guardat el: ...` a `FavoritesPage.tsx` i `variables.css` perquè es llegeixi sencer sota la foto.
- Actualitzats `README.md`, `docs/REGLES_I_EQUIP.md` i `docs/SEGUIMENT.md`.

## Proper pas exacte
1. Desar les 4 captures a `docs/screenshots/` (`01-explorar.png`, `02-detall.png`, `03-favorits.png`, `04-estat.png`).
2. Executar `npm run build` i `npx cap sync android`, i generar l'APK a Android Studio (**Build > Build App(s) / APK(s) > Build APK(s)**).
3. Eliminar `org.gradle.java.home` i `org.gradle.java.installations.paths` de `android/gradle.properties`.
4. Pujar el codi net (sense `node_modules`) a GitHub i fer l'entrega abans de les 23:59.