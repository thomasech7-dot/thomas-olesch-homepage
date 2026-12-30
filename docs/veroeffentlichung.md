# Homepage veröffentlichen

## 30. Dezember 2026

Die aktuelle Website liegt in `website/`. Der ältere Ordner `site/` gehört zur früheren Fassung.

Mit `npm run build` kopiert das Projekt die Website nach `dist/` und prüft zentrale Seiten und lokale Links. Die Weiterleitungen stehen in `vercel.json`.

Vercel ist wieder mit dem Repository verbunden. Nach Änderungen auf `main` den Produktionsstatus und die betroffenen Seiten unter https://thomasoleschcopywriting.de/ prüfen.

---

# Veröffentlichung auf Vercel

Datum: 11. Oktober 2026

- Team: Thomas / thomas11-1635
- Projekt: thomas-olesch-homepage
- Live-Adresse: https://thomas-olesch-homepage.vercel.app/
- Erstes Deployment: https://thomas-olesch-homepage-7m4s5ony7-thomas11-1635.vercel.app/
- Git-Deployment: Vercel-GitHub-Verbindung auf `thomasech7-dot/thomas-olesch-homepage`, Branch `main`
- Bereitstellung: zuerst Vercel Drop, danach automatischer Git-Deploy
- Produktionsstatus im Dashboard: Ready
- GitHub-Quellstand der Website: main

Die Vercel-API ließ die Projektanlage nicht zu (HTTP 403). Mit ausdrücklicher Zustimmung zum Browser-Fallback wurde der fertige Build über das angemeldete Dashboard importiert und bereitgestellt. Anschließend wurde die bestehende Vercel-GitHub-App nur für das Repository `thomasech7-dot/thomas-olesch-homepage` erweitert und das bestehende Vercel-Projekt mit diesem Repository verbunden.

## Live-Prüfung

Die permanente Vercel-Adresse zeigt die Homepage im ausgewählten Studio-Minimal-Design. Die Startseite wurde im Desktop-Browser geprüft: Hero-Bild ohne sichtbaren Rahmen, Schwarz/Orange-Stil, große Typografie und persönliche Bilder. Alle sechs unterschiedlichen persönlichen Originalfotos wurden nach dem Scrollen als geladen bestätigt. Die vier Leistungsseiten liefern die passenden Hauptüberschriften. Der Offline-Check des gleichen statischen Builds prüfte zuvor 8 Seiten und 159 interne Verweise. Ein visueller Smartphone-Test steht aus.

## Noch offen

- Eigene Domain und Weiterleitungen von bisherigen URLs.
- Finale Suchmaschinen-Publikation: Der Stand ist öffentlich erreichbar, bleibt aber mit noindex,follow eine Prüffassung. SITE_URL und SITE_PUBLISH werden erst für den bestätigten Veröffentlichungs-Ursprung gesetzt.
- Aktuelle Impressumsdaten und die tatsächlich genutzten Hostingdienste abschließend abgleichen.

## Gewählte Designvariante 1: Studio Minimal

Der neue Quellstand vom 11. Oktober 2026 enthält die ausgewählte Gestaltung und Originalfotos ohne CSS-Beschnitt. Offline geprüft: 8 Seiten, 159 interne Verweise, JSON-LD gültig. Build erfolgreich. Der Stand ist per Git-Deploy live und wurde im Desktop-Browser visuell geprüft.

Der frühere ZIP-Upload auf /new/drop wurde angenommen (23 Dateien). Der Versuch mit dem bestehenden Projektnamen wurde mit „Project already exists“ abgelehnt und hat kein weiteres Projekt angelegt. Die dauerhafte Lösung ist jetzt die Git-Verbindung zum bestehenden Projekt.

