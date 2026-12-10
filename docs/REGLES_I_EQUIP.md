# Regles de treball, equip i estils UI — RadioPulse

## 1. Context i equip del projecte
- **Projecte:** RadioPulse (PMDM — UVic / Teknós).
- **Data límit d'entrega:** 10/12/2026 23:59.
- **Repositori:** `https://github.com/Marti-Millas/Radiopulse.git`.
- **Entorn i compilació:** Treball d'UI i proves web a classe; compilació final de l'APK a l'equip amb Android SDK configurat (comprovant que no quedin rutes locals indegudes a `android/gradle.properties` ni `node_modules` al repositori).
- **Rols:** L'usuari valida la interfície, genera l'APK i gestiona manualment les pujades a GitHub; l'assistent revisa l'arquitectura, manté l'estil de classe i actualitza la documentació.

## 2. Regles de control i persistència de context
- **GitHub:** No pujar res a GitHub ni fer canvis remots sense permís exprés de l'usuari.
- **Persistència i estalvi de tokens:** Mantenir sempre actualitzat `docs/SEGUIMENT.md` amb l'estat real i el següent pas exacte per reprendre el treball sense repetir diagnòstics.
- **Transparència:** Indicar sempre quins fitxers s'han modificat i per què.

## 3. Estil de classe i regles UI
- **Estructura:** `src/pages/`, `src/components/`, `src/services/`, `src/types/`, `src/theme/`.
- **Patró API:** `CapacitorHttp.get` en natiu i `fetch` en web, amb estat `loading`, gestió d'errors i `fallback`.
- **Classes UI:** `.page-shell`, `.section-card`, `.photo-wrapper`, `.preview-photo` i `.saved-date`, evitant que cap text o botó quedi tallat en mòbil.