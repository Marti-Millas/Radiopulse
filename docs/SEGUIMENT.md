# Seguiment del projecte — RadioPulse

- **Projecte:** RadioPulse (PMDM — UVic / Teknós)
- **Estat actual:** Disseny visual fosc, contrast de cerca/xips, targeta de Favorits, documentació i captures preparades per pujar a GitHub. Pendent de generar l'APK a casa amb l'Android SDK, revisar `android/gradle.properties` i fer l'entrega abans de les 23:59.
- **Entrega límit:** 10/12/2026 23:59
- **API externa:** Radio Browser API (`https://de1.api.radio-browser.info/json/stations/search`) amb fallback local (`Catalunya Ràdio`, `RAC1`, `BBC World Service`).
- **Plugins Capacitor integrats (3):** `@capacitor/network`, `@capacitor/camera`, `@capacitor/haptics`.

## Historial pas a pas

### Pas 1 — Preparació del projecte i entorn
- Configurat el projecte `radiopulse` amb Ionic React + TypeScript + Capacitor.

### Pas 2 — Tipus de dades i servei d'API
- Creats els tipus a `src/types/station.ts` (`RadioStation` i `FavoriteStation`).
- Implementat `src/services/radioService.ts` amb `CapacitorHttp.get` en natiu i `fetch` en web, gestió d'errors i *fallback* d'emissores de prova.

### Pas 3 — Gestió de favorits i feedback hàptic
- Creat `src/services/favoritesService.ts` amb persistència a `localStorage` i feedback tàctil amb `@capacitor/haptics`.

### Pas 4 — 4 pantalles, navegació i plugins natius
- Implementades les 4 pantalles (`ExplorePage.tsx`, `StationDetailPage.tsx`, `FavoritesPage.tsx`, `StatusPage.tsx`) i el component `AppHeader.tsx`.
- Configurada la navegació per pestanyes i rutes a `src/App.tsx`, integrant `@capacitor/camera` a *Favorits* i `@capacitor/network` a *Estat*.

### Pas 5 — Poliment visual i proves en mode mòbil
- Unificat el tema fosc a `src/theme/variables.css`, millorat el contrast de la barra de cerca i dels xips a `ExplorePage.tsx`, i ajustat `FavoritesPage.tsx` perquè la foto es vegi sense tallar amb botons de foto clars i creu d'eliminació.
- Provat el flux complet, `localStorage`, favorits i comportament offline en vista mòbil.

### Pas 6 — Captures finals i documentació
- Desades les captures finals a `docs/screenshots/` i actualitzats `README.md`, `docs/REGLES_I_EQUIP.md` i `docs/SEGUIMENT.md`.

## Proper pas exacte
1. Comprovar que les 6 captures estan desades a `docs/screenshots/` amb els noms exactes enllaçats al `README.md`.
2. Revisar `git status` per assegurar que no hi ha `node_modules` ni rutes locals indegudes, i fer `git add .`, `git commit` i `git push`.
3. A casa (amb Android SDK): fer `git pull`, executar `npm run build` i `npx cap sync android`, generar l'APK a Android Studio (**Build > Build App(s) / APK(s) > Build APK(s)**), verificar `android/gradle.properties` i enviar l'entrega abans de les 23:59.