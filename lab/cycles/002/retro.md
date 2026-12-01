# Retro Zyklus 002 (P1 Compute-Allmende, Teil 1)

Datum: 2026-12-01

## Ergebnis
- Forschungsstand mit 8 Mechanismusfamilien und 12 offenen Problemen (Entwurf).
- Prüfer: 22 Einzelaussagen geprüft, 17 belegt, 2 zu stark vereinfacht, 1 nicht belegt (Seattle "30.649 Personen"), 0 falsch, 2 nicht geprüft. Alle Hauptzahlen (EU AI Factories, NAIRR, OpenAI-Umbau, LTBT) stimmen.
- Red-Team: Das Papier setzt Abgaben als wünschenswert voraus, Gegenpositionen fehlen (Ökonomie, Markt, Globaler Süden, Gewerkschaften, Sicherheitsposition). OP1/OP3 sind weniger offen als dargestellt. Asymmetrische Behandlung von Anthropic gegenüber OpenAI. Verdikt: Simulator (OP2+OP3) nicht als Zyklus 003.

## Prüfung der Hypothesen aus Zyklus 001
1. *Primärquellen-Regel senkt die Beanstandungsquote bei Zahlen unter 40 %.* **Bestätigt:** 5 von 22 beanstandet oder ungeprüft (23 %), bei Zahlen 1 von ca. 12. Aber: Der Prüfer fand mehrere falsch vergebene [V]-Etiketten. Regel bleibt, wird geschärft.
2. *Lückencheck reduziert übersehenes Material.* **Nicht bestätigt:** In Zyklus 001 übersah der Lückencheck den WWF-Befund, in Zyklus 002 wurde er gar nicht durchgeführt. Regel wird verbindlicher.
3. *Agenda-Empfehlung und Red-Team stimmen überein.* **Nicht bestätigt:** Das Red-Team kippte zum zweiten Mal die Empfehlung des Erstellers. Signal: Ersteller überschätzen die Offenheit von Problemen und die eigene Empfehlung.

## Änderungen (LOOP v0.2 → v0.3)
1. **Gegenpositionen sind Pflicht.** Jede Synthese enthält einen Abschnitt "Stärkste Gegenpositionen" mit mindestens drei Denkschulen, die die Grundannahme bestreiten, jeweils mit Quelle. *Hypothese:* Das Red-Team findet in Zyklus 003 keine fehlende Grundsatzgegenposition mehr.
2. **Neuheits- und Lösungscheck vor jeder Behauptung "offen" oder "neu".** Für jedes offene Problem und jeden Fund: gezielte Suche nach bestehenden Lösungen und Veröffentlichungen (mind. 2 Suchen), Ergebnis im Text. *Hypothese:* Das Red-Team stuft höchstens 1 von 10 offenen Problemen als "schon gelöst" ein.
3. **Interessenkonflikt-Regel.** Wenn ein Artefakt Organisationen behandelt, mit denen das Ersteller-Modell verbunden ist (Anthropic bei Claude, OpenAI bei GPT), prüft diesen Teil ein Modell einer anderen Familie, und alle Labore werden symmetrisch mit Drittquellen behandelt. Bis die Kreuzprüfung eingerichtet ist, wird der Abschnitt als "nicht kreuzgeprüft" markiert.
