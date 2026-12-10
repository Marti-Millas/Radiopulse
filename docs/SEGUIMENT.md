# Seguiment i memòria del projecte — RadioPulse

- **Projecte:** RadioPulse (PMDM — UVic / Teknós)
- **Repositori:** `https://github.com/Marti-Millas/Radiopulse.git`
- **Data límit d'entrega:** 10/12/2026 23:59
- **Estat actual:** Desenvolupament de pantalles, API, plugins natius, poliment visual, captures de pantalla, documentació i compilació de l'APK debug completats. Pendent de revisió final, neteja de rutes locals a `android/gradle.properties`, `git push` (quan l'usuari ho autoritzi) i enviament abans de les 23:59.
- **API externa:** Radio Browser API (`https://de1.api.radio-browser.info/json/stations/search`) amb *fallback* local (`Catalunya Ràdio`, `RAC1`, `BBC World Service`).
- **Plugins Capacitor integrats (3):** `@capacitor/network`, `@capacitor/camera`, `@capacitor/haptics`.

## Historial detallat per etapes

### Pas 1 — Preparació del projecte i entorn
- Configurat el projecte `radiopulse` amb Ionic React + TypeScript + Capacitor mantenint una estructura modular basada en les pràctiques i PACs de classe.

### Pas 2 — Tipus de dades i servei d'API
- Definits els tipus a `src/types/station.ts` (`RadioStation` i `FavoriteStation`).
- Implementat `src/services/radioService.ts` amb `CapacitorHttp.get` en entorn natiu i `fetch` en web, incloent-hi estat `loading`, gestió visible d'errors i dades de *fallback* locals.

### Pas 3 — Gestió de favorits i feedback hàptic
- Implementat `src/services/favoritesService.ts` amb persistència a `localStorage` i feedback tàctil mitjançant `@capacitor/haptics` en accions clau.

### Pas 4 — 4 pantalles, navegació i plugins natius
- Desenvolupades les 4 pantalles principals (`ExplorePage.tsx`, `StationDetailPage.tsx`, `FavoritesPage.tsx`, `StatusPage.tsx`) i el component reutilitzable `AppHeader.tsx`.
- Configurada la navegació i el *routing* a `src/App.tsx`, integrant `@capacitor/camera` a la gestió d'imatges de *Favorits* i `@capacitor/network` a *Estat* per reaccionar als canvis de connectivitat.

### Pas 5 — Poliment visual, accessibilitat i proves
- Consolidat el tema fosc a `src/theme/variables.css`, millorat el contrast de la barra de cerca i dels xips a `ExplorePage.tsx`, i ajustat `FavoritesPage.tsx` (contenidor compacte de `170px` amb `object-fit: contain` i fons fosc, botons diferenciats de *Canviar foto* / *Treure foto* i creu d'eliminació a dalt a la dreta).
- Verificat el flux d'ús, la persistència a `localStorage`, el comportament sense connexió / amb *fallback* i els estils en vista mòbil i `localhost`.

### Pas 6 — Captures, documentació i compilació Android
- Desades les captures finals a `docs/screenshots/` i actualitzats `README.md`, `docs/REGLES_I_EQUIP.md` i `docs/SEGUIMENT.md`.
- Sincronitzat el projecte amb Capacitor (`npm run build` i `npx cap sync android`) i compilat `android/app/build/outputs/apk/debug/app-debug.apk` (`BUILD SUCCESSFUL`).

## Alineació amb la rúbrica de la PAC (sobre 10 punts)
- **Funcionament general (2.0) i Ionic/navegació/UI (1.5):** 4 pantalles interconnectades, navegació clara, estats de càrrega i errors gestionats, tema fosc i contrastos revisats.
- **API i tractament de dades (2.0):** Consum asíncron de Radio Browser API amb *fallback* local i interacció real de cerca, detall i favorits.
- **Funcionalitats natives Capacitor (2.0):** 3 plugins integrats amb sentit dins del flux de l'app (`@capacitor/network`, `@capacitor/camera`, `@capacitor/haptics`).
- **Qualitat del codi, APK, GitHub/README i UX (2.0):** Estructura clara per carpetes (`src/pages/`, `src/components/`, `src/services/`, `src/types/`, `src/theme/`), APK generada a partir del codi del repositori, documentació i captures preparades.

## Observacions per a la prova i l'entrega
- S'ha generat `android/app/build/outputs/apk/debug/app-debug.apk` (`BUILD SUCCESSFUL`). Durant la prova en fred de l'emulador d'Android Studio en aquest equip local s'han produït bloquejos d'arrencada/toolchain, per la qual cosa la comprovació interactiva immediata s'ha realitzat en entorn local (`localhost`) i amb revisió de l'APK compilat.
- Cal revisar que `android/gradle.properties` no contingui rutes locals de l'equip ni que es pugi `node_modules` al repositori.


