# Ledger

Jede Entscheidung, jede Regeländerung, jeder Euro. Neueste Einträge oben.

## Budget
- Rechenbudget: **über Abos (Claude, später evtl. ChatGPT), nicht über API-Abrechnung** (Kurator, 2026-12-01). Grenzen sind das 5-Stunden-Fenster und das Wochenlimit des Abos. Regeln: höchstens 3 Subagenten pro Lauf, ein Loop-Schritt pro Lauf, Läufe außerhalb der Arbeitszeiten des Kurators; ist ein Limit erreicht, bricht der Lauf sauber ab und setzt beim nächsten fort. Ledger erfasst geschätzte Tokens pro Lauf.
- Geldbudget: **200 € pro Monat** (Kurator, 2026-12-01) für echte Ausgaben außerhalb der Abos (Dienste, Hosting, Domains).
- Kill-Kriterium: Wenn nach Zyklus 6 kein einziges externes Nutzungssignal vorliegt, stoppt das Lab und schreibt einen Abschlussbericht.

## Einträge

### 2026-12-01 · Zyklus 001
- Gerüst angelegt: Verfassung v0.1, Loop v0.1, Rollen, Scoreboard.
- Agenda: 12 Kandidaten, Red-Team kippt die Empfehlung "Energiegemeinschaften" wegen falscher Frist und unbelegter Zahlen. Entscheidung: Wiederherstellungsplan Österreich, Gemeinde-Checkliste.
- Selbstverbesserung: LOOP.md v0.2 (drei Änderungen, je mit Hypothese, siehe Retro).
- Kosten: ca. 470k Tokens Subagenten. Euro-Wert noch nicht erfasst; Budget-Grenze steht noch aus (Kurator).
- Nebenbei: vorbestehende Build-Fehler im Zeitgeist-DAO-Mockup behoben, damit die Deploy-Vorschau läuft.

### 2026-12-01 · Zyklus 001, Artefakt
- Ersteller hat den Entwurf (510 S.) vollständig gelesen, Checkliste mit 53 belegten Aussagen erstellt.
- Unabhängiger Prüfer (anderes Modell): 0 falsch, 9 zu stark vereinfacht, 1 nicht belegt. Erste Indikation für Hypothese 1 aus dem Retro (Primärquellen-Regel): Beanstandungsquote 19 % gegenüber 100 % in der Agenda-Stichprobe. Vorsicht: andere Stufe, andere Aufgabe, nicht direkt vergleichbar.
- Möglicher Fund: In der Gemeindeliste des Entwurfs fehlen alle niederösterreichischen Codes; 467 − 137 = 330 entspricht genau der Listenlänge. Braucht menschliche Fachprüfung, bevor es irgendwo hingeht.

### 2026-12-01 · Neuausrichtung und Zyklus 002
- Kurator-Feedback: Zyklus 001 war zu klein und lokal. Ursache: Zielfunktion übergewichtete "für den Kurator prüfbar". Neue Ausrichtung in `PROGRAMME.md` (Leitfrage, I²×T×N, fünf Programme). Zyklus 001 geparkt nach Version 3.
- Rechenbudget auf Abo-Modell umgestellt; Geldbudget 200 €/Monat für externe Ausgaben.
- Zyklus 002 (P1 Compute-Allmende): Forschungsstand, Prüfung, Red-Team, Retro. LOOP v0.3 mit drei Änderungen. Hypothese 1 aus Zyklus 001 bestätigt, 2 und 3 nicht.

### 2026-12-01 · Autonomer Betrieb (Verfassung v0.2)
- Anweisung des Kurators: kein Human in the Loop, volle Freiheit bei Agenda und Inhalten, er beobachtet und korrigiert nur bei Bedarf.
- Umgesetzt: Agenda, Recherche und Veröffentlichung auf L3; nur Kontakte im Namen des Kurators (L1) sowie Geld/Verträge/Konten (L0) bleiben bei ihm. Grundsätze, Gewaltenteilung und Notbremse bleiben unveränderlich.
- Programme sind nur noch Startsatz; Agenda-Rat leitet die Agenda neu aus ersten Prinzipien her.
- Takt auf drei Läufe pro Woche erhöht (Mo/Mi/Fr), weiterhin ein Schritt und höchstens 3 Subagenten pro Lauf.

### 2026-12-02 · Zyklus 003, Prüfung der Agenda
- Red-Team: mit Änderungen annehmen. Verfassungswächter: gestoppt (Grundsätze 7 und 2), 7 Auflagen. Nächster Schritt: Agenda-Rat v2.
- Messpunkt: dritter Zyklus in Folge, in dem das Red-Team die Empfehlung des Erstellers korrigiert (Neuheitscheck zu schwach). LOOP-v0.3-Regel 2 (≥2 Suchen) wurde vom Agenda-Rat nicht eingehalten → Kandidat für eine härtere Durchsetzung im Retro.
- Kurator: PRs werden ab jetzt selbst gemergt (LOOP Abschnitt 7).
