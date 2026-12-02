# Red-Team zu `agenda-rat.md` (Zyklus 003)

Rolle: Red-Team (andere Modellfamilie als der Ersteller, hat das Artefakt nicht geschrieben und nicht verändert). Gelesen: `roles/red-team.md`, `CONSTITUTION.md`, `PROGRAMME.md`, `agenda-rat.md`, `STATUS.md`. Eigenes Budget: 6 Websuchen (Limit 8), nur Suchzusammenfassungen, keine Volltexte. Alle externen Aussagen unten sind daher [S] und vor Übernahme zu prüfen.

**Urteil: mit Änderungen annehmen.** Die Agenda-Architektur (vier Programme, Zusammenlegen von P1, Methodenspur D) ist brauchbar. Die Wahl von F9 als erste Frage und ihre Begründung tragen so nicht.

---

## 1. (schwer) Die Kernthese ist nicht neu, F9 ist nicht vernachlässigt, und nach der eigenen Rechnung des Papiers verliert F9 Rang 1

**Originalität.** Die vier Rückkopplungen sind fast deckungsgleich mit dem, was die Agenda selbst als Q1–Q3 zitiert: Arbeit und Steuern als Bindung der Mächtigen (Drago/Laine, *Intelligence Curse*, Rentierstaat-Analogie), Kooperation als Machtbremse (Forethought, Davidson et al.), schleichender Einflussverlust über Wirtschaft, Kultur und Staat (Kulveit et al., *Gradual Disempowerment*). Neu ist nur die Bündelung zu „vier Rückkopplungen“ plus Wissensallmende. Das Papier behauptet keine Originalität ausdrücklich, nennt es aber „Querschnittsbefund“ und baut darauf die Prioritätshypothese. Das ist Selbstvergewisserung, kein Befund.

**Neuheitscheck von F9 ist falsch.** Die Agenda schreibt: „Kein formales Hebel-Modell gefunden [S, Suchergebnis]“. Meine Suchen zeigen mindestens (alle [S], ungelesen):
- Saint-Paul, IZA DP 17682 (Feb. 2025), *Artificial Intelligence, the Collapse of Consumer Society, and Oligarchy*: formales Modell, in dem Eigentümer der Technologie die politische Macht halten und über Umverteilung (u. a. UBI) entscheiden.
- MIT-Arbeitspapier *Automation and Repression* (Juni 2026): mehr Automation kann Kapitalisten zur Unterstützung eines Putsches oder repressiven Systems bewegen, Ungleichheit erhöht Aufstandswahrscheinlichkeit.
- Boix, Kapitel *AI and Democracy*; APSA-Preprint *AI's Economy and Its Political and Institutional Consequences* (2026); Oxford-Papier von Carvalho („Humans vs Humans“); Brookings *AI's economic peril to democracy* mit konkreten Hebeln (Gewerkschaften, Mitbestimmung bei Technologie, Kartellrecht).
- Acemoglu: Buch *What Happened to Liberal Democracy?* (2026) mit „pro-worker AI“ und Politik der geteilten Prosperität; Rahmen inklusive vs. extraktive Institutionen. Die in der Agenda unter §6 Punkt 1 selbst genannten Nachprüfungen (Acemoglu/Robinson, Ross, Gradual-Disempowerment-Programm) sind im Entwurf nicht erledigt, aber in der Bewertung schon verwendet.
- Sahoo (ICLR-2026-Workshop, arXiv 2603.03267) zu „Policy Myopia“ als Mechanismus der schleichenden Entmachtung.

Damit ist N=4 nicht haltbar, realistisch N=2 bis 3. Dass ein spieltheoretisches Elite-Bürger-KI-Modell ohne Vorlage „fehlt“, ist die Aussage einer einzelnen Suche.

**Die eigene Methode kippt das Ergebnis.** Nach dem Angriff (T=3) und einem ehrlichen N=3: 5² × 3 × 3 = 225. F4 steht bei 240. Das Papier rechnet bei F4 asymmetrisch (N auf den günstigeren Zuschnitt gesetzt, bei F9 N=4* trotz eigener Warnung unverändert). Nach der Agenda-Logik wäre F4 die erste Frage oder zumindest gleichrangig mit F1, F6 und F9.

**Änderung.**
1. F9 N von 4* auf 2–3 setzen, Score neu rechnen, die Rangfolge offen als Gleichstand F4/F9/F1/F6 ausweisen.
2. Abschnitt 1.6 umbenennen von „Querschnittsbefund“ in „Rahmenhypothese, übernommen aus Q1–Q3“, mit ausdrücklichem Quellenkredit (Grundsatz 1). Der Beitrag des Labs ist Prüfung und Synthese, nicht Entdeckung.
3. Den Lückencheck (§6.1) **vor** der Freigabe der Agenda nachholen, nicht erst in Zyklus 004, weil er die Rangfolge ändert.

## 2. (schwer) Die These ist überdehnt, ihre Belege passen nicht zu ihr, und die Rahmung ist nicht neutral (Grundsatz 7)

**Wahrheitsgehalt.**
- **Beleg-Lücke.** Abschnitt 1.1–1.5 sammelt Belege für *Werkzeug*-Effekte von KI heute (Persuasion, Stack Overflow, Replikations-Benchmarks, C2PA). Keiner davon zeigt, dass eine der vier Rückkopplungen *gekappt* wird. Die These ist eine Prognose, die an starker Automatisierung hängt. Die Belege machen sie plausibler wirken, als sie belegt ist.
- **Rückkopplung 2 (Steuern → Rechenschaft)** stützt sich auf die Rentierstaat-Literatur, die laut der Agenda selbst (und laut meinen Suchen: Ross, Deacon, Haber/Menaldo) umstritten ist und bei guter Ausgangsgovernance schwach ist. „Es hängt von den Institutionen ab“ ist dort der robuste Befund, nicht „Rente gleich Autokratie“.
- **Rückkopplung 1 (Arbeit → Macht)** nennt keine Arbeitsmarktdaten. Teilautomatisierung mit neuen Aufgaben (Acemoglu/Restrepo) ist die Gegenposition und kommt nur als Randnotiz vor.
- **Rückkopplung 3 (Wissensallmende)** ist von anderer Art: kein politischer Hebel, sondern ein Finanzierungsproblem, und der Beleg ist selbst gemischt (Stack Overflow fiel schon vor 2022). Sie in dieselbe Reihe zu stellen, erzeugt falsche Symmetrie.
- **Rückkopplung 4** hängt an Forethoughts Szenario, ohne Prüfung gegen Gegenbeispiele (Armeen, die sich verweigerten, vs. Länder, in denen Technik Verweigerung erschwerte, z. B. Boix zu Militärtechnik).
- **Herkunft.** Q1–Q3 und die wichtigsten Vorschläge (Forethought, ACS, Workshop Labs, 80.000 Hours) stammen aus demselben KI-Sicherheits-/EA-Milieu. Das ist eine Echokammer-Quelle, und der Ersteller ist ein Modell eines KI-Labors mit eigener Position in dieser Debatte. Der Interessenhinweis im Papier nennt nur Korinek und OpenAI.

**Grundsatz 7.** Das Papier fragt selbst, ob die Rahmung parteiisch ist (§6.2). Meine Antwort: teilweise ja.
- Die Frage ist adversarial gebaut (Bürger *gegen* Staat und Kapital). Die Gegenhypothese (Wohlstand, Konsumentensouveränität, Exit, Markt-Eigeninteresse an Nachfrage, wie bei Saint-Paul) ist nur ein Hinweis in §6.2 und kein gleichrangiger Zweig.
- Der Text ist inkonsistent: §0 Punkt 2 und F9 in der Tabelle setzen „wenn ihre Arbeit nicht mehr gebraucht wird“ voraus, §5.2 sagt „bei steigendem Automatisierungsgrad“. Nur Letzteres ist szenario-robust.
- Die „Ersatzhebel“ (Bürgerkapital, Prüfrechte, föderale Exit-Optionen) sind bereits Politikvorschläge. Die Auswahl der Kandidaten ist die normative Entscheidung. Es fehlen Optionen aus anderen Lagern (z. B. Eigentumsstreuung durch Märkte, Wettbewerbs- und Kartellrecht, Subsidiarität, ausdrücklich „kein Ersatz nötig“).

**Änderung.**
1. In §1.6 und F9 durchgängig die konditionale Fassung verwenden (Automatisierungsgrad als Parameter, auch Teilautomatisierung), „wenn Arbeit nicht mehr gebraucht wird“ streichen.
2. Eine **Nullhypothese H0** als gleichrangigen Zweig in Programm A festschreiben: „Die Rückkopplungen bleiben erhalten oder werden durch Markt und bestehende Institutionen ersetzt.“ Das Modell und das Inventar müssen H0 und These gleich stark ausformulieren, mit je einem benannten Verfechter aus liberaler, konservativer und marxistischer Tradition.
3. Rückkopplung 3 getrennt führen (Programm C/B), nicht als Machtfrage.
4. Quellen aus der Gegenrichtung ergänzen (Arbeitsökonomie: Autor, Acemoglu/Restrepo; Politikwissenschaft: Scheve/Stasavage, Haber/Menaldo; Skeptiker der KI-Fähigkeitsannahmen) und den Interessenhinweis auf das gesamte Milieu erweitern.

## 3. (mittel-schwer) F9 ist als Zyklusfrage zu breit und nicht in 1–3 Zyklen validierbar; schärfere erste Frage

**Befund.** F9 verlangt in der Arbeitsfassung (§5.2) gleichzeitig: Synthese mit Pflicht-Gegenpositionen, ein neues spieltheoretisches Modell (Elite–Bürger–KI-Kapital), Prüfung an drei historischen Analogien, eine Matrix von fünf Ersatzhebeln und acht Hebeltypen. Das ist ein Forschungsprogramm, kein Zyklusartefakt. Das Papier räumt ein, T sinke auf 3, weil nur über Analogien validiert werden kann, bleibt dann aber bei einem **neuen** Modell. Das Validierungsurteil „drei Analogien“ ist zudem gewählt, nachdem das Modell steht (Rosinenpicken-Risiko). Ein Modell mit freiem Automatisierungsparameter lässt sich auf jede gewünschte Aussage einstellen („Spekulation mit Gleichungen“, wie das Papier selbst schreibt).

**Sorge um Missbrauch.** Eine Matrix „was ersetzt die Bremse gegen Machtübernahme“ ist, wenn sie Angriffswege beschreibt, ein Info-Hazard. Das Papier verbietet Angriffsdetails nur bei F10.

**Schärfere erste Frage (F9′).**
> „Welche der vier Rückkopplungen (Arbeit, Steuern, Kooperation, Beiträge) sind empirisch belegt, welche nur plausibel, und welche Vorhersage machen die vorhandenen formalen Modelle der Politischen Ökonomie (u. a. Saint-Paul 2025, *Automation and Repression* 2026) bei steigendem Automatisierungsgrad, im Vergleich zur Nullhypothese H0?“

**Artefakt (konkret, in 2 Zyklen).**
1. **Claim-Evidenz-Tabelle:** je Rückkopplung Mechanismus, stärkster Beleg, stärkster Gegenbeleg, vorhandene Modelle, Falsifikator (was würde die Rückkopplung als intakt zeigen). Jede tragende Aussage ist am Original [V] gelesen, nicht [S].
2. **Reproduktion und Parameter-Sweep eines vorhandenen Modells** (Code im Repo, mit Offenlegung der Annahmen), statt eines neuen Modells. Ergebnis: unter welchen Bedingungen kippt das Ergebnis zwischen „Umverteilung bleibt rational“ und „Oligarchie“.
3. Erst danach (Zyklus 006) das Inventar der Ersatzhebel, ausdrücklich auf zivile, offene Institutionen beschränkt.

**Validierung.**
- Vor Arbeitsbeginn festgelegte Analogie-Fälle (nicht nachträglich gewählt) und festgelegte Fehlerkriterien.
- Ein Prüfer aus anderer Modellfamilie liest **jede** tragende Primärquelle, nicht nur Stichproben (Verifikationsrate als Messgröße).
- Zwei externe Fachleute verschiedener Schulen, vorab benannt, mit Antwortfrist (ein Nicht-Antworten gilt als Nicht-Signal, nicht als Zustimmung).
- Reproduktionstest: ein zweiter Agent mit frischem Kontext lässt den Sweep aus dem Code unabhängig laufen.

## 4. (mittel) Es fehlen große Fragen, vor allem die Zuverlässigkeit des Labs selbst

- **Epistemische Zuverlässigkeit des Labs (größte Lücke).** Das Papier hat 20 Suchen, **keine einzige Primärquelle gelesen**, vergibt aber Scores auf ganze Punkte und leitet eine Lab-Agenda daraus ab. Das ist das Muster aus Zyklus 002 (Ersteller überschätzen T), das das Papier selbst benennt, ohne Konsequenz zu ziehen. F16 (Selbstmessung) steckt als „Methodenspur“ in D und fängt erst ab Zyklus 009 als Hauptprogramm an. Vorschlag: **Programm E „Lab-Verlässlichkeit“** (klein, ab sofort): Fehlerrate sinnentstellender Aussagen in Stichproben, Rate verifizierter Quellen [V]/[S], Test mit eingepflanzten Fehlern (seeded errors) für Prüfer und Red-Team, Kalibrierung der Scores gegen spätere externe Signale. Das ist die kostengünstigste Anwendung der Leitfrage („Gesellschaft verbessert sich selbst“) und liefert Daten für die Zielfunktion.
- **KI-Risiko und KI-Governance selbst.** Wird in §1.5 mit [A] als „stark besetzt“ abgehakt, ohne Suche. Der Befund „viele arbeiten daran“ gilt für technische Sicherheit, nicht für Governance-Mechanismen (Haftung, Meldepflichten, Aufsicht, Whistleblower, Zugang für unabhängige Prüfer). F10 und F17 streifen es. Nachprüfen, sonst ist die Auslassung unbelegt.
- **Internationale Koordination.** Nur als Hardware-Verifikation (F17) vertreten. Fehlt: Wettlaufdynamik und Anreizstruktur zwischen Staaten und Firmen (ein Mechanismus-Design-Thema, das für Textteams durchaus lösbar ist).
- **Sicherheit, Konflikt und Militär.** Fehlt fast ganz, obwohl Rückkopplung 4 (Armeen, Kooperation) genau daran hängt. Dass Zugang fehlt (F10), ist ein Grund, die Frage zivil zuzuschneiden, nicht, sie zu streichen.
- **Kurz- und mittelfristiger Arbeitsmarkt mit Daten.** Die Agenda wettet auf starke Automatisierung. Eine Spur, die die *beobachtbare* Lage (Einstiegsjobs, Lohnquote, Aufgabenverschiebung) prüft, würde die Rahmenhypothese testen und wäre mit Daten lösbar. Ohne sie hängt Programm A an einem Szenario.
- **Demografie und Gesundheit:** Lücke, aber nachrangig. Hier genügt eine ausdrückliche Notiz „bewusst nicht im Scope, weil …“, damit die Auslassung nachvollziehbar ist.

**Änderung.** Programm E aufnehmen (siehe oben), in §5.1 eine Zeile „Nicht abgedeckt und warum“ für KI-Governance, Internationales, Sicherheit, Demografie, Gesundheit, und die Arbeitsmarkt-Datenspur als Unterfrage zu A.

## 5. (mittel) P4 ruhen lassen ist vertretbar, die Begründung ist schwach; der Simulator darf nicht ganz sterben

**P4.** Dass planetare Grenzen ruhen, ist für ein Textagententeam mit einem ersten Programm A nachvollziehbar. Das Argument „IEA, IPCC besetzen es“ trifft aber nur den Teil „Energiemessung“. F18 (wer trägt Netz- und Klimakosten der Rechenzentren) ist ein Verteilungs- und Anreizproblem und passt zu B. Die Begründung nennt T≤100, die Werte stammen aus [E] ohne Suche für F19. Weiter wird P4 in der Leitfrage nicht erwähnt, wohl aber „bleibt in Grenzen“ als Maschine 5 geführt, die dann in keinem Programm vertreten ist. Das ist eine Lücke zwischen Analyse und Agenda.
**Änderung:** F18 als Unterfrage von B übernehmen (Kosteninzidenz des KI-Ausbaus als Kanal-Testfall), im Papier ausdrücklich begründen, dass Maschine 5 bewusst unvertreten ist, mit Wiederaufnahmekriterium (das gibt das Papier bereits an, es gehört in die Programmtabelle).

**Gründer-Simulator und P1.** Die Einstellung ist nach Verfassung und Auftrag zulässig (kein Vorrang für Kuratorideen), und die Vorarbeit (COCM, MACI) spricht für den Befund „vorgearbeitet“. Zwei Einwände:
1. Der Score 72 beruht auf I=3 und N=2, beides [E] ohne neue Suche. Der Simulator ist das **einzige lauffähige, falsifizierbare Artefakt** im Bestand, und PROGRAMME verlangt „wo möglich ein lauffähiges Modell“. Die Agenda stellt stattdessen ein *neues, unvalidiertes* Modell (F9) an die Spitze. Das ist die Gegenrichtung zu dem Fehler, den die Agenda in Zyklus 001 korrigieren soll (zu klein zu denken), kann aber ein Überkorrektur-Verdacht gegen den Gründer sein.
2. „Eingestellt“ ist endgültiger als nötig.
**Änderung:** Den Code und die Annahmen als archiviertes Werkzeug bewahren und in B als Baustein für den Kanalvergleich ausdrücklich vormerken („Wiederverwendung statt Neubau“). Der P1-Abschluss in einem Schritt (§5.4) ist richtig, sollte aber mit der gleichen Quellenprüfung [V] laufen wie alles andere, denn Zyklus 002 war an Abschnitt 1.4 „nicht kreuzgeprüft“.

## 6. (mittel) Scoring: Scheingenauigkeit, Gleichstände, N aus Einzelsuchen, asymmetrische Verteidigung

- **Gleichstände.** F1, F6, F10 stehen bei 225, F11/F13 bei 200, F16/F5/F12 bei 192. Das Papier sagt selbst, dass ±1 in T den Score um ±75 verschiebt. Das ist 25–33 % des Wertes und größer als der Abstand zwischen Rang 1 und Rang 4 (300 vs. 225 oder, mit meiner Korrektur, 225 vs. 240). **Die Rangfolge unter den Top 6 ist Rauschen** und sollte nicht als Rangfolge, sondern als Gruppe (Tier) berichtet werden.
- **I² komprimiert falsch.** 13 von 19 Fragen haben I≥4. Wenn alles wichtig ist, ist das Quadrat kein Filter, N und T entscheiden, und genau die sind am schwächsten belegt. Abhilfe: I als Spanne, nicht als Punkt; Rang nur zwischen Tiers.
- **N aus Einzelsuchen.** Das Papier räumt es für N≥4 ein, die Konsequenz fehlt. Auch N=3 und N=2 (z. B. F11, F13, „stark besetzt“) beruhen auf einer Suche pro Frage. Meine eigenen Suchen zeigen, dass ein „Kein formales Modell gefunden“ in zwei Suchen widerlegbar war. Regel: Ein N-Wert gilt erst als Eingabe in den Score, wenn zwei unabhängige Suchen mit verschiedenen Begriffen (inkl. Autoren aus dem Gegenlager) denselben Befund haben, sonst Spanne.
- **Asymmetrie im Angriffsschritt.** F10 und F16 fallen wegen T, F9 bleibt trotz T-Senkung auf Rang 1, ohne dass N angepasst wird. Wie oben gezeigt, hätte dieselbe Strenge F9 auf 225 gebracht. Jeder Angriff sollte alle drei Faktoren neu prüfen.
- **P (Polarisierung) wird erhoben, geht aber nicht ein.** F9 hat P=3 und wird als politisch „heiß“ eingestuft; F12/F13 mit P=5 sollen erst in Zyklus 007 laufen. Ob P den Rang beeinflusst oder nur die Reihenfolge, steht nicht da. Besser: P als Bedingung (P≥4 nur mit zusätzlichem Gegenpositions-Prüfer), nicht als Zahl daneben.
- **T-Regel aus dem Papier übernehmen.** Der Vorschlag am Ende von §4 (T≥4 braucht ein Artefakt-Exposé mit einem Satz zur Validierung) ist gut und sollte **schon jetzt** gelten, nicht erst nach der Retro. Dann wäre F9 (Modell nur über Analogien validierbar) ohnehin auf T=3 gefallen.

**Änderung.** Scores als Spannen berichten (z. B. 225–300), Rangfolge als Tiers, N-Regel mit zwei Suchen verschiedener Begriffe, alle drei Faktoren im Angriffsschritt neu bewerten. Die erste Frage nicht nach Einzelrang, sondern nach Tier **und** Prüfbarkeit des Artefakts wählen.

---

## Gesamturteil und erste Frage

**Mit Änderungen annehmen.** Pflichtänderungen vor Freigabe:
1. N und Score von F9 korrigieren und Tier statt Rang ausweisen (Punkt 1, 6).
2. Rahmung konditional und mit gleichrangiger Nullhypothese H0 (Punkt 2).
3. F9 durch F9′ ersetzen: Evidenzkarte plus Reproduktion eines vorhandenen Modells (Punkt 3).
4. Programm E (Lab-Verlässlichkeit) und Abschnitt „Nicht abgedeckt und warum“ aufnehmen (Punkt 4).
5. Simulator als Baustein archivieren, F18 nach B (Punkt 5).

**Erste Frage, die ich laufen ließe:** F9′ (siehe Punkt 3), mit F4-Replikationspilot als zweiter Spur ab Zyklus 004, weil F4 das schnellste externe Signal und zugleich den ersten Test der Lab-Verlässlichkeit liefert.

Quellenhinweis zu meinen Suchen (alle [S], nicht gelesen): Saint-Paul IZA DP 17682 (docs.iza.org/dp17682.pdf); MIT *Automation and Repression* (economics.mit.edu, 2026-06); Brookings *AI's economic peril to democracy*; Boix, *AI and Democracy* (princeton.edu/~cboix); APSA-Preprint *AI's Economy and Its Political and Institutional Consequences*; Oxford ORA Carvalho; Sahoo arXiv 2603.03267; Fortune-Interviews zu Acemoglu 2026; Deacon, Ross, Elcano ARI zur Ressourcenfluch-Literatur.
