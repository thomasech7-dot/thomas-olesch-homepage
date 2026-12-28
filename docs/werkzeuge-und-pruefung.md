# Werkzeugstand und Prüfgrenzen

Stand: 28.12.2026.

## Verwendet
- Pure Persuasion AI: Analyzer, SEO Content Writer, Brand Voice Extractor, Native Copy Writer und KITO. Anwendung auf Kundennutzen, Quellen, Markenstimme und nächste Schritte. Keine exportierten Schulungsinhalte.
- Anthropic Frontend Design: vorhandene Schwarz-Orange-Identität, klare Hierarchie, konkrete Arbeitsproben.
- Impeccable 4.13.21: Layout, Lesbarkeit, Kontrast, responsive Regeln. Der abschließende statische Scan von site/ meldet keine Funde. Das ist keine Garantie für vollständige Barrierefreiheit.
- UI/UX Pro Max von nextlevelbuilder: im Projekt installiert. Abgleich von Bewegungsreduktion, Fokus, Touchflächen und Struktur. Die pauschalen Farb-/Schriftvorschläge der Datenbank wurden nicht übernommen, weil sie vom konkreten Briefing abweichen.
- 21st: offizieller Skill geladen und im Projekt abgelegt, CLI über npm genutzt. Komponentensuche benötigt eine Anmeldung; keine bestehende Anmeldung oder gespeicherte Taste vorhanden. Die öffentliche Tabs-Referenz von Origin UI wurde als Vergleich geprüft, nicht als installierter React-Baustein ausgegeben.
- GitHub: versionierter Arbeitszweig und Vercel-Buildprüfung. Bestehende automatische GitHub→Vercel-Verbindung.

## Quellen der offenen Werkzeuge
- https://github.com/anthropics/skills/tree/main/skills/frontend-design
- https://github.com/pbakaus/impeccable
- https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- https://github.com/21st-dev/magic-mcp
- https://21st.dev/@originui/components/tabs

## Klare Grenzen
- Die Installation gilt für dieses Website-Projekt, nicht automatisch für Thomas' Mac oder sämtliche Chats.
- Keine 21st-Komponentengenerierung und kein kostenpflichtiger 21st-Dienst verwendet.
- Keine echten iPhone-/Safari-Messungen und keine privaten Search-Console-Daten verfügbar.
- Projekt-Demos sind als Beispiele gekennzeichnet und stehen auf noindex. Sie führen keine Bestellungen oder Anfragen aus.

## Abschlussprüfung
- 21st CLI: 22 Dateien geprüft; 0 Fehler, 0 Warnungen, 76 informative Hinweise zu Farbwerten. Auch Token-Definitionen werden als Hinweis markiert; keine pauschale automatische Ersetzung.
- Browser: Startseite bei 320 und 768 Pixel Rahmenbreite, Blogartikel und Brand Design bei 390 Pixel geprüft. Keine horizontale Seitenüberbreite nach Korrektur der Serviceüberschrift. Das Menü öffnet sich und der Blog-Link navigiert erfolgreich.
- Desktop-Vorschau und Demo-Umschalter visuell geprüft. Scrollgebundener Bildeffekt aktiv.
- Test-Hilfsseite vor Veröffentlichung entfernt.
