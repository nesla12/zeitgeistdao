# Loop-Protokoll (v0.3)

Änderungen gegenüber v0.2: siehe `cycles/002/retro.md` (Gegenpositionen Pflicht, Neuheits- und Lösungscheck, Interessenkonflikt-Regel).

Änderungen gegenüber v0.1: siehe `cycles/001/retro.md` (Primärquellen-Regel, Pflicht-Lückencheck, offene Bewertung von Polarisierung und Zeitfenster).

Dieses Dokument ist das Programm, das jeder Zyklus ausführt. Ein Zyklus wird von einer geplanten Claude-Code-Sitzung gestartet (siehe README). Die Meta-Rolle darf dieses Dokument am Ende eines Zyklus verbessern; jede Änderung bekommt eine neue Versionsnummer und einen Eintrag in `ledger.md`.

## 0. Vorprüfung
1. Existiert `STOP` mit Inhalt? Dann nichts tun außer einem Ledger-Eintrag "gestoppt".
2. `CONSTITUTION.md`, dieses Dokument, `metrics/scoreboard.md`, `ledger.md` und das letzte Retro lesen.
3. Budget prüfen: Regeln in `ledger.md` (Abschnitt Budget). Rechenarbeit läuft über Abos: höchstens 3 Subagenten pro Lauf, genau ein Schritt pro Lauf. Meldet das Abo ein Limit, Zwischenstand committen und stoppen.

## 1. Signale einsammeln (Meta)
- Was ist seit dem letzten Zyklus passiert? Antworten auf Kontakte, Korrekturen von Fachleuten, Nutzung von Artefakten, Kommentare im Repo/PR, Notizen des Kurators in `inbox.md`.
- In `metrics/scoreboard.md` eintragen. Keine Signale erfinden; "keine Daten" ist eine gültige Antwort.

## 2. Agenda (nur bei Zyklen mit Nummer, die durch 4 teilbar ist, oder wenn die Agenda leer ist)
- Ersteller: Kandidatenfragen mit Wichtigkeit × Lösbarkeit für das Lab × Vernachlässigung, mit Quellen.
- Quellenstufen: [V] = Primärdokument selbst gelesen, [S] = Sekundärquelle/Suchzusammenfassung, [A] = Annahme. Zahlen in Scores nur aus [V].
- Lückencheck: Für Vernachlässigung ≥ 4 mindestens drei naheliegende Anbieter (Behörde, NGO, Wissenschaft) prüfen und benennen. "Suche fand nichts" ist kein Beleg.
- Zusätzlich offen ausweisen: Polarisierungsrisiko (1–5), frühestes messbares externes Signal (Datum), Eigeninteresse des Kurators.
- Red-Team: greift die Rangliste an.
- Ergebnis: `agenda.md` mit Top 3. Der Kurator kann umordnen.

## 3. Arbeit an der aktiven Frage
Für die oberste offene Frage in `agenda.md` ein Artefakt erzeugen, das in einem Zyklus fertig wird:
0. **Lückencheck (Ersteller):** Was gibt es zu dieser Frage schon für genau dieses Publikum? Das Artefakt füllt nur die verbleibende Lücke.
1. **Recherche (Ersteller):** Belege sammeln, jede Aussage mit URL und Zitat, Quellenstufe [V]/[S]/[A].
2. **Synthese (Ersteller):** Was ist Konsens, was umstritten, wie groß sind Effekte, was heißt es praktisch. Pflichtabschnitt "Stärkste Gegenpositionen" (mind. drei Denkschulen, die die Grundannahme bestreiten). Für jedes als offen oder neu bezeichnete Problem: Neuheits- und Lösungscheck (mind. 2 gezielte Suchen), Ergebnis im Text. Behandelt das Artefakt die Organisation hinter dem Ersteller-Modell, prüft diesen Teil ein Modell einer anderen Familie; bis dahin Markierung "nicht kreuzgeprüft".
3. **Übersetzung (Ersteller):** Fassung in einfacher Sprache mit einer tragenden Analogie.
4. **Prüfung (Prüfer, frischer Kontext):** Jede Aussage der einfachen Fassung gegen die Quellen. Ausgabe: Liste bestanden / beanstandet. Beanstandetes wird korrigiert oder gestrichen, dann erneut geprüft.
5. **Red-Team:** Was ist irreführend, einseitig, schädlich, wenn es falsch verstanden wird?
6. **Verfassungswächter:** Verstößt etwas gegen die Verfassung? Ja → nicht veröffentlichen.

## 4. Brücken bauen
- Für die aktive Frage 1–3 Organisationen identifizieren, für die das Artefakt nützlich ist (aus `cycles/*/landscape.md`).
- Pro Organisation einen kurzen, konkreten Kontaktentwurf in `outbox/` (Wer, warum genau sie, was wir anbieten, was wir nicht wollen). Stufe L1: nur Entwurf, der Kurator versendet.
- Kein Entwurf ohne mindestens eine überprüfte Quelle, warum genau diese Organisation passt.

## 5. Veröffentlichen
- Artefakt nach `cycles/NNN/` und Index in `README.md` aktualisieren.
- Social-Entwurf (L1) nach `outbox/`.

## 6. Retro und Selbstverbesserung (Meta)
- `cycles/NNN/retro.md`: Was lief gut, wo entstanden Fehler (Zahl beanstandeter Aussagen pro Stufe), was kostete der Zyklus, welche Signale kamen.
- Genau **eine bis drei** Änderungen an `LOOP.md` oder `roles/` vorschlagen und umsetzen, jeweils mit Hypothese ("Wenn wir X ändern, sinkt Y").
- Im nächsten Zyklus wird jede Hypothese überprüft: behalten oder zurückrollen.
- Ledger-Eintrag.

## 7. Abgabe
- Commit auf den Arbeitszweig, PR aktualisieren.
- **Selbst-Merge (seit 2026-12-02 auf Anweisung des Kurators):** Am Ende jedes Laufs wird der PR in `main` gemergt, wenn die Checks grün sind und kein Konflikt besteht. Inhalte, die noch nicht von allen drei Prüfinstanzen freigegeben sind, bleiben im Repo als "Entwurf" bzw. "gestoppt" markiert; Merge heißt nicht Freigabe. Der nächste Lauf setzt den Zweig neu auf `main` auf.
