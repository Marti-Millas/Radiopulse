# Regles de treball, equip i estils UI — RadioPulse

## 1. Context i equip del projecte
- **Projecte:** RadioPulse (PMDM — UVic / Teknós).
- **Data límit d'entrega:** 10/12/2026 23:59.
- **Carpeta local:** `C:\radiopulse`.
- **Entorn Android local:** JDK 21 a `C:\Java\jdk-21` (eliminar `org.gradle.java.home` i `org.gradle.java.installations.paths` de `android/gradle.properties` abans de pujar a GitHub).
- **Rols:** L'usuari valida a l'emulador, genera l'APK i gestiona manualment les pujades a GitHub; l'assistent revisa l'arquitectura, manté l'estil de classe i actualitza la documentació.

## 2. Regles de control i persistència de context
- **GitHub:** No pujar res a GitHub ni fer canvis remots sense permís exprés de l'usuari.
- **Persistència i estalvi de tokens:** Mantenir sempre actualitzat `docs/SEGUIMENT.md` amb l'estat real i el següent pas exacte per reprendre el treball sense repetir diagnòstics.
- **Transparència:** Indicar sempre quins fitxers s'han modificat i per què.

## 3. Estil de classe i regles UI
- **Estructura:** `src/pages/`, `src/components/`, `src/services/`, `src/types/`, `src/theme/`.
- **Patró API:** `CapacitorHttp.get` en natiu i `fetch` en web, amb estat `loading`, gestió d'errors i `fallback`.
- **Classes UI:** `.page-shell`, `.section-card`, `.photo-wrapper`, `.preview-photo` i `.saved-date`, evitant que cap text o botó quedi tallat en mòbil.