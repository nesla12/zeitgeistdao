# Agenda-Rat Zyklus 003: Die Agenda des Labs aus ersten Prinzipien

Zyklus 003 · Rolle: Agenda-Rat (Ersteller) · Stand: 01.12.2026 · Status: **Entwurf, nicht freigegeben** (geht an Red-Team aus anderer Modellfamilie und an den Verfassungswächter, siehe `STATUS.md`)

**Auftrag.** Die Agenda aus der Leitfrage neu herleiten, ohne Vorrang für die fünf Startprogramme, für Ideen des Kurators oder für bereits geleistete Arbeit. Grundsatz 7 (Wertepluralismus) gilt: Wo eine Frage politisch umstritten ist, zeigt das Lab Positionen und Zielkonflikte, es empfiehlt keine Partei.

## Legende und Methode

- **[V]** Selbst gelesenes Primärdokument. In diesem Zyklus gilt das nur für die Lab-Dateien (Verfassung, PROGRAMME, Zyklus 002). **Kein externer Beleg in diesem Papier ist [V]**: Alle externen Aussagen stammen aus Suchzusammenfassungen und Abstract-Auszügen.
- **[S]** Sekundärquelle oder Suchzusammenfassung, nicht am Original geprüft. Nach LOOP v0.2 dürfen Zahlen mit [S] nicht in Scores eingehen. Die Scores unten beruhen deshalb nicht auf einzelnen Zahlen, sondern auf Urteilen [E]. Die Zahlen illustrieren nur.
- **[A]** Annahme oder Allgemeinwissen, in diesem Zyklus nicht belegt.
- **[E]** Eigene Schlussfolgerung. Ein Argument, das angegriffen werden soll.

**Budget.** 20 Websuchen (Obergrenze ausgeschöpft), keine Volltexte gelesen. Für jede Kandidatenfrage gab es mindestens einen gezielten Neuheitscheck. Mehrere Suchen deckten zwei Fragen ab. Das genügt **nicht** dem Lückencheck nach LOOP v0.3 (mindestens 2 Suchen pro „offen“-Behauptung, mindestens 3 Anbieter bei N ≥ 4). Jeder N-Wert ≥ 4 ist deshalb **vorläufig** und muss vor Arbeitsbeginn nachgeprüft werden (Abschnitt 6).

**Interessenhinweis.** Der Ersteller ist ein Modell von Anthropic. Die Fragen F11 und F13 berühren Vorschläge von OpenAI und Sam Altman und Arbeiten von Anton Korinek (unbezahltes Mitglied im Economic Advisory Council von Anthropic [S, Q12]). Diese Teile sind **nicht kreuzgeprüft** (LOOP v0.3, Interessenkonflikt-Regel).

**Bewertung.** Score = I² × T × N, Maximum 625.
- **I (Wichtigkeit, 1–5):** Wie stark hängt die Selbstverbesserungsfähigkeit einer Gesellschaft unter fortgeschrittener KI an dieser Frage? Wie groß und wie unumkehrbar ist der Schaden, wenn sie falsch beantwortet wird?
- **T (Lösbarkeit für KI-Agententeams, 1–5):** Kann ein Team aus Ersteller, Prüfer und Red-Team in 1–3 Zyklen echten Erkenntnisfortschritt liefern, also Mechanismus-Design, ein formales Modell, eine Simulation oder eine strenge Synthese, die Fachleute nicht schon haben? Ohne Feldexperimente, ohne Datenzugang, ohne Labor.
- **N (Vernachlässigung, 1–5):** Wie wenig arbeiten andere *in genau diesem Zuschnitt* daran? Mit Neuheitscheck.
- Zusätzlich nach LOOP: **Polarisierungsrisiko P (1–5)**.

---

## 0. Kurzfassung

1. Eine Gesellschaft verbessert sich über fünf Maschinen. Sie **erkennt** (Medien, Wissenschaft), **entscheidet** (Politik, Institutionen), **verteilt** (Geld, Märkte, Eigentum, öffentliche Finanzen), **lernt** (Bildung, Kultur) und **bleibt in Grenzen** (Ökologie, Sicherheit, KI-Risiko). Fortgeschrittene KI greift alle fünf gleichzeitig an. Gemeinsam ist den stärksten Befunden 2024–2026 ein Muster: **KI entwertet die Rückkopplungen, über die Menschen bisher Einfluss hatten** (Arbeit als Verhandlungsmacht, Steuern als Bindung des Staates, menschliche Beiträge zu Wissensallmenden, menschliche Kooperation als Bremse gegen Machtmissbrauch) [E, gestützt auf Q1–Q3, Q8, Q11].
2. Aus 19 Kandidatenfragen gewinnt nach Score und Angriff: **„Welche Hebel behalten Bürgerinnen und Bürger gegenüber Staat und Kapital, wenn ihre Arbeit nicht mehr gebraucht wird, und welche Institutionen können fehlende Hebel ersetzen?“** (F9, Score 400, nach Angriff 300).
3. Neue Agenda mit **vier Programmen** statt fünf:
   - **A „Hebel der Vielen“:** Sozialvertrag und Machtbalance.
   - **B „Erträge und Geldordnung nach der Arbeit“:** nimmt P1 und P3 auf.
   - **C „Epistemische Infrastruktur“:** Wissenschaft, Medien, Wissensallmenden.
   - **D „Lernfähige Institutionen“:** nimmt P2 und P5 teilweise auf, dazu die Selbstanwendung auf das Lab.
4. **P1 Compute-Allmende wird zusammengelegt** und geht in Programm B auf. Die Verteilschicht der Gründeridee mit dem Gutschein-Simulator wird **eingestellt** (Score 72, zweimal vom Red-Team abgelehnt). Das Papier aus Zyklus 002 wird in einem einzigen Schritt abgeschlossen und als Stand der Forschung veröffentlicht. Seine stärksten offenen Probleme wandern weiter: OP6, OP7 und OP8 nach B, OP5 nach D.
5. **Planetare Grenzen (P4)** ruht. Grund ist nicht geringe Wichtigkeit, sondern geringe Lösbarkeit und Vernachlässigung *für dieses Lab* (Abschnitt 5.3).
6. Empfohlene Reihenfolge: **A (Zyklen 004–006) → C (ab 005, zweite Spur) → B (ab 007) → D (laufend als Methodenspur, als Hauptprogramm ab 009)**.

---

## 1. Die fünf Maschinen der Selbstverbesserung: Fehlermodi und was KI ändert

### 1.1 Erkennen: Information, Medien, Wissenschaft

**Fehlermodi heute.**
- (a) Aufmerksamkeitsökonomie: Plattformen optimieren auf Engagement, nicht auf Verständnis [A, gut belegt in der Literatur, hier nicht geprüft].
- (b) Die Selbstkorrektur der Wissenschaft ist langsam. Replikation wird kaum belohnt [A].
- (c) Öffentliche Wissensallmenden (Wikipedia, Q&A-Foren) beruhen auf unbezahlten Beiträgen.

**Was KI ändert (Belege 2024–2026).**
- **Überzeugung wird billig, und sie ist nicht wahrheitsgebunden.** In drei Experimenten mit rund 77.000 Personen im Vereinigten Königreich überzeugten LLMs am stärksten, wenn sie viele prüfbare Behauptungen lieferten. Gerade die überzeugendsten Einstellungen waren am wenigsten genau. Durch Nachtraining stieg die Überzeugungskraft um bis zu 51 %. Kleine Modelle lassen sich so überzeugend machen wie große. 36–42 % des Effekts waren nach einem Monat noch messbar [S, Q4].
- **Chatbots werden Nachrichtenkanal.** 7 % nutzten 2025 wöchentlich KI-Chatbots für Nachrichten, bei unter 25-Jährigen 15 % [S, Q5].
- **Wissensallmenden schrumpfen.** Die Aktivität auf Stack Overflow sank innerhalb von sechs Monaten nach ChatGPT um etwa 25 %, verglichen mit Plattformen ohne ChatGPT-Zugang [S, Q6]. Wikipedia-Artikel, deren Inhalt sich mit ChatGPT-Antworten überschneidet, verloren mehr Aufrufe und Bearbeitungen als andere [S, Q7]. Ein Gegenbefund: Der Rückgang bei Stack Overflow begann schon 2020 [S, Q6].
- **Die Wissenschaft wird geflutet.** Laut einem einzelnen Anbieter-Detektor waren 21 % der Gutachten zur ICLR 2026 vollständig KI-generiert [S, Q8]. Bei NeurIPS stiegen die Einreichungen von 9.467 (2020) auf 21.575 (2025) [S, Q8].
- **Verifikation wird ebenfalls billiger.** Agenten erreichen bei der Bewertung von Reproduzierbarkeit erst 21,4 % (REPRO-Bench 2025). Beim Neuschreiben von Analysecode aus dem Paper allein sind sie aber „quite successful“ (ETH 2026) [S, Q9].
- **Provenienz-Standards sind brüchig.** C2PA-Manifeste lassen sich entfernen und neu signieren. Unabhängige Sicherheitsanalysen raten vom Einsatz bei hohem Risiko ab [S, Q10].

**Verdichtung [E].** Für alle Akteure fallen die Grenzkosten von Überzeugung und von Textproduktion gegen null. Die Prüfkapazität wächst langsamer. Die Gesellschaft erkennt schlechter, *wenn* die Prüfung nicht ebenso automatisiert und institutionell verankert wird wie die Produktion.

### 1.2 Entscheiden: Politik, Institutionen, Deliberation

**Fehlermodi heute.**
- (a) Institutionen sind langsamer als technischer Wandel. Hadfield und Clark: Öffentliche Regulierung arbeitet auf einer Zeitskala, die „much slower than AI progress“ ist [S, Q13].
- (b) Polarisierung und geringe Beteiligung [A].
- (c) Die Kontrolle durch „viele Hände“ ist die implizite Bremse gegen Machtmissbrauch: Soldaten, Beamte und Angestellte müssen mitmachen [A, klassisches Argument].

**Was KI ändert.**
- **Machtergreifung durch Wenige wird technisch möglich.** Davidson, Finnveden und Hadshar (Forethought, April 2025) argumentieren: Wenn KI und Roboter menschliche Kooperation ersetzen, kann eine sehr kleine Gruppe auch in etablierten Demokratien die Macht übernehmen, etwa über heimlich loyale Systeme. Gegenmaßnahmen könnten das Risiko „substantially“ senken [S, Q2].
- **Schleichende Entmachtung ohne Putsch.** Kulveit et al. (ICML 2025): Schrittweise KI-Fortschritte können den menschlichen Einfluss auf Wirtschaft, Kultur und Staat aushöhlen, nicht umkehrbar und ohne bewusste Machtergreifung. Es gebe „no concrete, plausible plan“ dagegen [S, Q1].
- **KI-vermittelte Deliberation funktioniert im Labor.** Die Habermas Machine wird gegenüber menschlichen Moderatoren bevorzugt [S, Q14]. Die Kritik daran ist stark: Sie reduziere Deliberation auf Textoptimierung, und die Öffentlichkeit sei skeptisch, was eine neue „deliberative divide“ erzeugen könne [S, Q14].
- **KI-Delegierte werden vorgeschlagen.** Etwa „One Person, One Bot“ (Lavi 2025) und Fish et al. (2025) mit einer formalen Definition digitaler Repräsentation. Dagegen steht das Legitimitätsproblem, dass für Menschen statt durch sie entschieden wird [S, Q15].

**Verdichtung [E].** KI verbessert die *Werkzeuge* des Entscheidens (Synthese, Vermittlung). Sie untergräbt aber die *Bedingungen*, unter denen Entscheidende überhaupt auf Bürger hören müssen. Das zweite ist gravierender und weniger bearbeitet.

### 1.3 Verteilen: Geld, Märkte, öffentliche Finanzen, Eigentum

**Fehlermodi heute.**
- (a) Steuersysteme hängen am Arbeitseinkommen [S, Q11].
- (b) Unterversorgung mit Gemeingütern. Das ist das klassische Trittbrettfahrer-Problem [A].
- (c) Die Geldpolitik hat zwei Ziele, aber kein Verteilungsmandat. Seigniorage fließt an Staat und Banken, nicht an Bürger [A].

**Was KI ändert.**
- **Die Steuerbasis erodiert.** Korinek und Lockwood (NBER/Brookings, Dez. 2025) beschreiben zwei Stufen. Zuerst sinkt die Lohnquote, und Konsumsteuern müssen tragen. Mit AGI wird auch die Besteuerung menschlichen Konsums unzureichend. Geprüft werden Steuern auf Roboter, Compute und Token sowie Staatsfonds und Windfall Clauses [S, Q11]. Weinzierl hält dagegen: Am Ende bleibe nur Kapital und Vermögen als Basis [S, Q11].
- **Die Geldpolitik gerät unter Druck.** Fornaro und Wolf (2026): Möglich ist eine Mischung aus schnellem Produktivitätswachstum, schwacher Einstellung und hoher Inflation, dazu ein fallender natürlicher Zins nahe der Nullgrenze [S, Q16]. Der IWF (2026) und die Bank of Canada (2026) empfehlen Flexibilität und bessere Diagnostik [S, Q16]. **Kein Treffer** zur Frage, wem die Geldschöpfung in einer KI-Wirtschaft zugutekommen sollte [S, Q16, Suchergebnis].
- **Bürgerkapital ist politischer Mainstream geworden, parteiübergreifend.** OpenAI schlägt einen Public Wealth Fund vor (Policy-Papier, April 2026). Altman sprach von 50 % Eigenkapital der Top-Labore und von „universal basic compute“. Sanders brachte einen Gesetzesvorschlag für eine einmalige Abgabe von 50 % in Aktien ein. Newsom ließ das Modell prüfen [S, Q17, **nicht kreuzgeprüft**]. Kritik: Eine solche Beteiligung wirkt im Crash wie eine Staatsgarantie [S, Q17].
- **Die Gemeingut-Finanzierung** über QF, RetroPGF und Gutscheine ist erprobt. Ihre harten Probleme sind Identität, Absprachen und Wirkungsmessung [V, Zyklus 002, Abschnitt 0 Punkt 5].

**Verdichtung [E].** Das Verteilungsproblem verschiebt sich vom *Wie viel* (Sozialpolitik) zum *Über welchen Kanal* (Steuer, Eigentum, Geld, Selbstbindung). Die Kanäle unterscheiden sich in ihrer Robustheit gegen Ausweichen, Vereinnahmung und Neuverhandlung.

### 1.4 Lernen: Bildung, Kultur

**Fehlermodi heute.**
- (a) Bildung zielt auf Abschlüsse statt auf Kompetenz [A].
- (b) Kulturelle Vielfalt hängt an Produktionskosten und Plattformen [A].

**Was KI ändert.**
- **Kompetenz geht durch Auslagern verloren.** Im Feldexperiment mit fast 1.000 Schülerinnen und Schülern schnitt die Gruppe mit ungeschütztem GPT-Zugang nach Wegnahme des Werkzeugs etwa 17 % schlechter ab als die Gruppe ohne Zugang. Ein Tutor mit Schutzvorkehrungen verhinderte das weitgehend (Bastani et al., PNAS 2025) [S, Q18].
- Weniger offene Wissensbeiträge bedeuten weniger öffentliche Lernressourcen (siehe 1.1) [E].

**Verdichtung [E].** Das *Design* entscheidet, ob KI Kompetenz aufbaut oder abbaut. Design ist eine Frage von Voreinstellungen, Prüfungsformaten und Anreizen, also institutionell gestaltbar.

### 1.5 In Grenzen bleiben: Ökologie, Sicherheit, KI-Risiko

**Fehlermodi heute.**
- (a) Planetare Grenzen werden überschritten, globale Allmenden schlecht gesteuert [A].
- (b) Internationale Abkommen scheitern an der Verifikation [A].

**Was KI ändert.**
- **Strombedarf der Rechenzentren.** Die IEA rechnet für 2030 mit rund 945 TWh, etwa doppelt so viel wie 2024 und knapp 3 % des Weltstroms. Für 2035 reicht die Spanne von 700 bis 1.700 TWh [S, Q19].
- **Verifikation von KI-Abkommen.** Es gibt Vorschläge für mehrschichtige Verifikation (RAND 2025, Oxford AIGI 2025). Die für Verträge wichtigsten Mechanismen, etwa Compute-Messung auf dem Chip, sind technisch am wenigsten reif [S, Q20].
- **KI-Risiko im engeren Sinn** (Fehlausrichtung, Missbrauch). Es wird hier nur über die Machtfragen (1.2) behandelt, weil die technische Sicherheitsforschung stark besetzt ist [A].

**Verdichtung [E].** Die Grenzen-Fragen sind wichtig. Ihre Hebel liegen aber in Technik, Diplomatie und Energiesystemen, wo ein textbasiertes Agententeam wenig beitragen kann, was IEA, IPCC, RAND, GovAI und AISI nicht schon leisten.

### 1.6 Querschnittsbefund [E]

Über alle fünf Maschinen hinweg schwächt KI vier **Rückkopplungen**, die Gesellschaften bisher korrigierbar gemacht haben:

1. **Arbeit → Verhandlungsmacht:** Wer gebraucht wird, wird gehört.
2. **Steuern → Rechenschaft:** Ein Staat, der von seinen Bürgern lebt, muss auf sie hören. Die Rentierstaat-Analogie bei Drago und Laine [S, Q3].
3. **Beiträge → Wissensallmende:** Menschen schreiben, Maschinen lernen daraus.
4. **Kooperation → Machtbremse:** Ohne viele Hände kein Putsch.

Daraus folgt die Prioritätshypothese dieser Agenda: **Die wichtigste Arbeit liegt dort, wo KI eine Rückkopplung kappt, und nicht dort, wo KI ein Werkzeug verbessert.** Diese Hypothese soll das Red-Team angreifen.

---

## 2. Kandidatenfragen (19)

Kürzel der Maschinen: E = Erkennen, Ent = Entscheiden, V = Verteilen, L = Lernen, G = Grenzen. Wer schon daran arbeitet, steht in der Spalte „Neuheitscheck“.

| # | Maschine | Frage | Neuheitscheck: wer arbeitet schon daran |
|---|---|---|---|
| F1 | E | **Persuasionsschutz:** Welche institutionellen Regeln senken die Falle „überzeugend und ungenau“ politischer KI, ohne eine Wahrheitsbehörde zu schaffen? Gemeint sind Offenlegung, Genauigkeitshaftung, Gegenrede-Agenten und Ratenbegrenzung. | Hackenburg, Tappin et al. (Oxford, AISI), messend [S, Q4]. Institutionelles Design ist kaum sichtbar [S, Suchergebnis]. |
| F2 | E | **Plattformanreize:** Welche Kombination aus Ranking-Regeln, Interoperabilität und Geschäftsmodell-Auflagen verschiebt Plattformen weg vom Engagement? | Prosocial Ranking Challenge (9.386 Nutzer: −0,03 SD Polarisierung, kaum Engagement-Kosten) [S, Q21]. Dazu Community Notes, Ovadya, Knight Institute [A]. Stark besetzt. |
| F3 | E | **Provenienz:** Welche Architektur macht die Herkunft von Inhalten robust? | C2PA, Microsoft, RAND, IACR-Analysen [S, Q10]. Stark besetzt, technisch. |
| F4 | E | **Verifikation skaliert mit Produktion:** Wie müssen Anreize und Institutionen der Wissenschaft (Journals, Förderung, Begutachtung) umgebaut werden, wenn Produktion *und* Prüfung fast kostenlos werden? Pilot: agentische Replikation. | REPRO-Bench, ReplicatorBench, ETH 2026 (Agenten-Technik) [S, Q9]. SCORE, I4R [A]. Der *institutionelle* Zuschnitt ist wenig sichtbar [S, Suchergebnis]. |
| F5 | E/V | **Wissensallmende finanzieren:** Wer bezahlt menschlich erzeugtes öffentliches Wissen, wenn KI die Nachfrage abzieht? Optionen: Lizenzabgabe, kollektive Verhandlung, Attributionszahlung. | Messung: PNAS Nexus, MIT [S, Q6, Q7]. Mechanismen: Verwertungsgesellschafts-Analogie, Datengenossenschaften [A, ungeprüft]. |
| F6 | Ent | **Lernende Gesetze:** Wie gestaltet man Regeln, die mit KI-Tempo lernen, ohne Rechtssicherheit und Legitimität zu verlieren? Mittel: Experimentierklauseln, Sunset, Pflichtevaluation, regulatory markets. | Hadfield/Clark, Hadfield 2026 [S, Q13]. OECD Policy Experimentation [S, Q22]. Mittel besetzt. |
| F7 | Ent | **KI-Deliberation legitim machen:** Welche Prüfprotokolle und Kontrollrechte machen KI-vermittelte Deliberation fair und manipulationsfest? | DeepMind, Knight Institute, AIES-Kritik, Evaluationsrahmen 2026 [S, Q14]. CIP, Stanford DDL [A]. Stark besetzt. |
| F8 | Ent | **KI-Delegierte:** Unter welchen Bedingungen dürfen KI-Agenten Bürger in kollektiven Entscheidungen vertreten, und wo nie? | Lavi 2025, Fish et al. 2025, Novelli/Floridi 2025 [S, Q15]. Junges Feld. |
| F9 | Ent/V | **Hebel der Vielen:** Welche Hebel behalten Bürger gegenüber Staat und Kapital, wenn ihre Arbeit nicht mehr gebraucht wird? Welche Institutionen ersetzen fehlende Hebel? Als formales Modell plus Mechanismus-Inventar. | Kulveit et al. (Problem, „no concrete plan“) [S, Q1]. Drago/Laine (Essay, konzeptionell) [S, Q3]. Forethought (Teilaspekt Putsch) [S, Q2]. Rentierstaat-Literatur (Ross; Haber/Menaldo) [A]. Kein formales Hebel-Modell gefunden [S, Suchergebnis]. |
| F10 | Ent/G | **Viele-Hände-Ersatz:** Welche institutionellen und technischen Kontrollen ersetzen die Bremse „menschliche Kooperation“? Etwa verteilte Schlüsselkontrolle, gesetzestreue KI, Prüfrechte. | Forethought, GovAI, 80.000 Hours [S, Q2]. Mittel besetzt, teils sicherheitssensibel. |
| F11 | V | **Steuerbasis nach der Arbeit:** Welche Steuerarchitektur bleibt bei sinkender Lohnquote tragfähig? Mit Inzidenz und Ausweichen einer Compute- oder Token-Abgabe (P1 OP7, OP8). | Korinek/Lockwood, Weinzierl, Brookings, Tax Foundation, Cato [S, Q11; V, Zyklus 002 Red-Team]. Stark besetzt. |
| F12 | V | **Geldordnung unter KI:** Wem soll Geldschöpfung zugutekommen, und wie sieht das Mandat aus, wenn KI Produktivitätsschock und Lohnquotenfall zugleich bringt? Optionen: Bürgerdividende aus Seigniorage, neues Mandat, Vollgeld- und CBDC-Varianten. | Fornaro/Wolf, IWF, Bank of Canada, Brainard (Stabilisierung) [S, Q16]. Verteilungskanal Geldschöpfung: kein Treffer [S, Q16]. Polarisierung hoch. |
| F13 | V | **Bürgerkapital:** Wie müsste ein Public Wealth Fund bzw. Universal Basic Capital aus KI-Erträgen gestaltet sein (Governance, Schutz vor Vereinnahmung, Crash-Risiko, Neuverhandlungsfestigkeit)? | OpenAI, Altman, Sanders, Berggruen, Nayebi (CMU) [S, Q17]. Politisch heiß. Neutraler Designvergleich nicht gefunden [S, Suchergebnis]. **Nicht kreuzgeprüft.** |
| F14 | V | **Verteilschicht Gemeingut-Topf:** QF, Gutscheine, paarweise Vergleiche (die bisherige P1-Arbeit). | Gitcoin, COCM, Optimism/OSO, Metagov, MACI [V, Zyklus 002 Red-Team]. Stark besetzt. |
| F15 | L | **Kompetenzerhalt:** Welche Voreinstellungen, Prüfungsformate und Anreize verhindern Kompetenzverlust durch KI-Auslagerung? | Bastani et al. [S, Q18]. Große EdTech- und OECD-Forschung [A]. Stark besetzt, braucht Feldexperimente. |
| F16 | L/Meta | **Lernfähigkeit messen:** Wie misst man, wie schnell eine Gesellschaft oder Institution Fehler erkennt und korrigiert? Mit Selbstanwendung auf das Lab. | IIPP Public Sector Capabilities Index (nur Städte) [S, Q22]. OECD Agility-Werkzeuge [S, Q22]. Ein nationaler Index fehlt laut Suche [S]. SGI nicht geprüft. |
| F17 | G | **Verifikation internationaler KI-Abkommen.** | RAND, Oxford AIGI, Scher/Thiergart, Ansari 2026 [S, Q20]. Stark besetzt, Hardware. |
| F18 | G | **Energie der KI-Infrastruktur:** Wer trägt Netz- und Klimakosten des Ausbaus von Rechenzentren? | IEA [S, Q19]. Netzregulierer, Thinktanks [A]. Besetzt. |
| F19 | G | **KI für ökosoziale Koordination** (das bisherige P4). | Klimaforschung, Climate Change AI [A]. Diffus. |

---

## 3. Bewertung

Die Begründungen sind kurz gehalten. Alle Werte sind [E]. P ist das Polarisierungsrisiko.

| # | I | I² | T | N | **Score** | P | Begründung (Stichworte) |
|---|---|---|---|---|---|---|---|
| **F9** | 5 | 25 | 4 | 4* | **400** | 3 | Trifft drei der vier gekappten Rückkopplungen. Formales Modell und Inventar sind für Agenten machbar (Politische Ökonomie, Spieltheorie, historische Analogien). Problem benannt, Lösung fehlt [S, Q1]. |
| F16 | 4 | 16 | 4 | 4* | 256 | 1 | Grundlage für die Leitfrage selbst und für die Zielfunktion des Labs. Ein nationaler Index fehlt. |
| F4 | 4 | 16 | 5 | 3 | 240 | 1 | Agenten können genau das. Liefert dem Lab ein Richtigkeits-Signal und ist Selbstanwendung. Technik besetzt, Institutionendesign weniger. |
| F1 | 5 | 25 | 3 | 3 | 225 | 4 | Größter direkter Angriff auf das Erkennen [S, Q4]. Die Regeln berühren aber die Meinungsfreiheit. |
| F6 | 5 | 25 | 3 | 3 | 225 | 2 | Tempoproblem ist zentral. Literatur existiert, Synthese plus Mustergesetz wäre neu. |
| F10 | 5 | 25 | 3 | 3 | 225 | 2 | Sehr wichtig. Lösbarkeit begrenzt, weil Militär- und Sicherheitswissen fehlt. |
| F11 | 5 | 25 | 4 | 2 | 200 | 4 | Wichtig und modellierbar, aber Korinek & Co. sind vorn. |
| F13 | 5 | 25 | 4 | 2 | 200 | 5 | Politisch akut 2026. Der Designvergleich ist machbar. Viele Akteure. |
| F5 | 4 | 16 | 4 | 3 | 192 | 2 | Gut zu modellieren (Verwertungsgesellschaft als Vorbild). Schließt an P1 an. |
| F12 | 4 | 16 | 3 | 4* | 192 | 5 | Kühnste Frage. Der Verteilungskanal Geld ist vernachlässigt, Modellierung schwer. |
| F7 | 4 | 16 | 4 | 2 | 128 | 2 | Stark besetzt. |
| F8 | 3 | 9 | 4 | 3 | 108 | 2 | Interessant, aber nachgeordnet: Erst muss Repräsentation überhaupt Gewicht haben (F9). |
| F17 | 5 | 25 | 2 | 2 | 100 | 2 | Hardware, Diplomatie. |
| F2 | 4 | 16 | 3 | 2 | 96 | 3 | Das Feld hat jetzt Feldexperimente [S, Q21]. Was das Lab beitragen könnte, ist unklar. |
| F15 | 4 | 16 | 3 | 2 | 96 | 1 | Braucht RCTs. |
| F19 | 4 | 16 | 2 | 3 | 96 | 3 | Diffus, datenabhängig. |
| F14 | 3 | 9 | 4 | 2 | 72 | 1 | Vom Red-Team zweimal als vorgearbeitet eingestuft [V, Zyklus 002]. |
| F3 | 4 | 16 | 2 | 2 | 64 | 1 | Kryptographie, Standards. |
| F18 | 3 | 9 | 3 | 2 | 54 | 3 | IEA und Regulierer sind vorn. |

\* N ≥ 4 ist vorläufig. Für den vollen Lückencheck fehlen Suchen (siehe Methode).

**Sensitivität [E].** Würde N bei F9 nach vollständigem Lückencheck auf 3 fallen, ergäbe das 300, immer noch Rang 1. Ein Score in einer der Fragen F1, F6 oder F10 ändert sich bei ±1 in T um ±75. Diese drei liegen also innerhalb der Messunschärfe gleichauf.

---

## 4. Adversarialer Schritt: die Top 5 (wegen Gleichstand sechs Fragen)

### F9 Hebel der Vielen (400)
**Stärkster Einwand.** Die Frage setzt ein Szenario voraus, in dem Arbeit weitgehend überflüssig wird, und das ist umstritten. Die Debatte um den Ressourcenfluch selbst ist ungelöst: Haber und Menaldo bestreiten den Zusammenhang von Rohstoffrenten und Autokratie [A]. Ein formales Modell der „Hebel“ politischer Macht lässt sich kaum validieren, es bleibt Spekulation mit Gleichungen. Dazu droht Lagerbildung: Links liest „Kapital gegen Arbeit“, rechts „der Staat wird übermächtig“.
**Antwort.** Der Einwand senkt T von 4 auf 3. Grund: Validierung ist nur über historische Analogien möglich (Rentierstaaten, Militärrevolutionen, Wahlrechtsausweitung nach Massenheeren). Neuer Score 300, **Rang bleibt 1**. Die Frage wird szenario-robust zugeschnitten. Gefragt ist ein *Inventar* der Hebel (Stimme, Steuer, Arbeit, Wehrdienst, Konsum, Daten, Eigentum, Recht) mit der Prüfung, welche unter welchem Automatisierungsgrad erhalten bleiben. Das ist auch nützlich, wenn nur Teilautomatisierung eintritt. Pflichtabschnitt: Gegenpositionen aus liberaler, konservativer und marxistischer Tradition.

### F16 Lernfähigkeit messen (256)
**Stärkster Einwand.** Zusammengesetzte Indizes sind berüchtigt: Die Gewichtung ist willkürlich, und es droht Goodhart („wer misst, wird optimiert“). „Lernfähigkeit“ ist normativ aufgeladen, denn Lernen in welche Richtung? Außerdem lässt sich die Gültigkeit in 1–3 Zyklen nicht prüfen, weil die Korrekturgeschwindigkeit einer Gesellschaft erst über Jahre sichtbar wird. Und wer würde den Index nutzen?
**Antwort.** Der Einwand trägt. T sinkt von 4 auf 3, Score 192, **Rang fällt von 2 auf etwa 7**. F16 wird keine eigene Hauptfrage, sondern **Methodenspur in Programm D** und dient zuerst der Selbstmessung des Labs. Gemessen wird dort eng definiert: Fehlerkorrektur-Latenz, also die Zeit vom Hinweis bis zur Korrektur.

### F4 Verifikation skaliert mit Produktion (240)
**Stärkster Einwand.** Der technische Teil (Agenten replizieren Papers) wird von gut finanzierten Gruppen schon gebaut [S, Q9], dort würde das Lab nur nachbauen. Der institutionelle Teil (Journals, Förderer umbauen) ist ein altes Thema der Meta-Science, das Center for Open Science und andere arbeiten seit Jahren daran [A]. Und Replikationen allein sind keine „intellektuelle Innovation“.
**Antwort.** Für den technischen Zuschnitt sinkt N auf 2. Für den institutionellen Zuschnitt *unter der Bedingung billiger Produktion und billiger Prüfung* bleibt N bei 3, das ist eine neue Lage seit 2025 [E]. **Rang bleibt in den Top 5.** Zuschnitt: Ein Mechanismus-Design („Was muss sich an Begutachtung, Publikation und Förderung ändern?“), getestet durch eine kleine agentische Replikationsserie an ausgewählten, politisch genutzten Studien. Die Serie liefert das schnellste externe Signal, denn Autorinnen und Autoren antworten.

### F1 Persuasionsschutz (225)
**Stärkster Einwand.** Jede Regel zur „Genauigkeit“ politischer Rede braucht eine Instanz, die über Wahrheit entscheidet. Das ist mit liberaler Ordnung schwer vereinbar und wird von jeder Seite als Waffe gegen die andere gesehen (P = 4). Außerdem bleibt die reale Wirkung begrenzt, solange Menschen keine langen politischen Gespräche mit Chatbots führen, wie die Autoren selbst betonen [S, Q4].
**Antwort.** Der Rang ändert sich nicht, der Zuschnitt schon. Statt Inhaltsregeln: **Struktur- und Verfahrensregeln** wie Offenlegung von Nachtraining auf Persuasion, Belegpflicht pro Behauptung, Gegenrede-Recht und Werbetransparenz. Diese werden gegen Positionen aus mehreren Lagern geprüft. F1 geht als zweite Frage in Programm C.

### F6 Lernende Gesetze (225)
**Stärkster Einwand.** Langsamkeit ist ein Merkmal, kein Fehler. Gewaltenteilung, Minderheitenschutz und Rechtssicherheit brauchen Zeit, und „agile Regulierung“ ist oft ein Codewort für Deregulierung oder für Exekutivmacht. Die OECD bearbeitet Sandboxes und Experimentierklauseln seit Jahren [S, Q22].
**Antwort.** Der Einwand verschiebt die Frage von „schneller“ zu „lernfähig bei gleicher Kontrolle“. Rang bleibt etwa 4. Die Frage geht als **Top-Frage in Programm D**, weil sie die konkreteste Anwendung von F16 ist. Artefakt: eine Mustervorlage für eine Experimentierklausel mit Sunset, vorab festgelegten Erfolgsmaßen und Kontrollgruppe. Sie übernimmt die Logik von P1 OP5 (Wirkungsmessung).

### F10 Viele-Hände-Ersatz (225)
**Stärkster Einwand.** Der Kern liegt bei Militär, Informationssicherheit und Laborinterna. Ein öffentliches Agententeam ohne Zugang dazu produziert Allgemeinplätze. Es gibt außerdem ein Info-Hazard-Risiko, wenn es Angriffswege detailliert.
**Antwort.** Der Einwand trägt. T sinkt von 3 auf 2, Score 150, **Rang fällt aus den Top 5**. F10 wird **Unterfrage von F9** und beschränkt sich auf die zivile, institutionelle Seite (Prüfrechte, verteilte Kontrolle, Whistleblower-Schutz). Keine Angriffsdetails.

**Rangliste nach Angriff [E]:** F9 (300) · F4 (240) · F1 (225) · F6 (225) · F11 (200) · F13 (200) · F16, F5, F12 (je 192) · F10 (150) · Rest unverändert.

**Was der Angriff am Verfahren zeigt [E].** Zwei der sechs Spitzenfragen fielen bei ehrlicher Prüfung der Lösbarkeit. Das bestätigt den Befund aus Zyklus 002: Ersteller überschätzen T. Vorschlag für die Retro: T-Werte ≥ 4 brauchen künftig ein konkretes Artefakt-Exposé mit einem Satz zur Validierungsmethode.

---

## 5. Neue Agenda

### 5.1 Programme

| Neu | Programm | Kernfrage | Fragen | Erbt von |
|---|---|---|---|---|
| **A** | **Hebel der Vielen: Sozialvertrag und Machtbalance** | Wie bleibt eine Gesellschaft korrigierbar durch ihre Mitglieder, wenn deren Arbeit, Steuern und Kooperation nicht mehr gebraucht werden? | **F9** (Top), F10, F8 | neu, Teile von P3 |
| **B** | **Erträge und Geldordnung nach der Arbeit** | Über welche Kanäle (Steuer, Eigentum, Selbstbindung, Geldschöpfung) sollen Erträge aus KI-Kapital an die Gesellschaft zurückfließen, und wie robust ist jeder Kanal gegen Ausweichen, Vereinnahmung und Neuverhandlung? | **F13+F11** (Top, als Kanalvergleich), F12, F5, P1-OP6/7/8 | **P1 (zusammengelegt)**, P3 |
| **C** | **Epistemische Infrastruktur** | Wie hält die Prüfkapazität einer Gesellschaft mit KI-Produktion und KI-Überzeugung Schritt? | **F4** (Top), F1, F5 (gemeinsam mit B) | Teile von P2 |
| **D** | **Lernfähige Institutionen** (mit Selbstanwendung) | Wie werden Regeln und Institutionen lernfähig, ohne Kontrolle und Legitimität zu verlieren, und wie misst man das? | **F6** (Top), F16 (Methodenspur, zuerst am Lab), F7, F15, P1-OP5 | P2, P5 (teilweise) |

### 5.2 Top-Frage pro Programm (Arbeitsfassung)

- **A / F9:** „Welche Hebel (Stimme, Steuer, Arbeit, Wehrdienst, Konsum, Daten, Eigentum, Recht) behalten Bürgerinnen und Bürger gegenüber Staat und Kapital bei steigendem Automatisierungsgrad? Welche institutionellen Ersatzhebel sind denkbar, und welche Zielkonflikte haben sie?“
  *Artefakt:* (1) Synthese mit Pflicht-Gegenpositionen. (2) Ein einfaches, offenes spieltheoretisches Modell (Elite – Bürger – KI-Kapital) mit Automatisierungsgrad als Parameter, geprüft gegen drei historische Analogien. (3) Eine Matrix der Ersatzhebel: Bürgerkapital, verfassungsrechtliche Prüfrechte, verteilte Kontrolle über KI-Systeme, Steuerbindung, föderale Exit-Optionen.
  *Externes Signal:* Kommentar von mindestens zwei benannten Fachleuten aus verschiedenen Denkschulen (vorab festlegen).
- **B / F13+F11:** „Kanalvergleich: Steuer auf Compute/Token, Bürgerkapital/Public Wealth Fund, Gewinn-Selbstbindung, Geldschöpfung. Wie schneiden sie bei Ausweichen, Vereinnahmung, Neuverhandlung und Crash-Risiko unter drei Lohnquoten-Szenarien ab?“ Keine Empfehlung, sondern Zielkonflikte (Grundsatz 7).
- **C / F4:** „Wie müssen Begutachtung, Publikation und Förderung umgebaut werden, wenn Produktion und Prüfung fast kostenlos werden?“ Mit einer kleinen agentischen Replikationsserie an politisch genutzten Studien als Testfall.
- **D / F6:** „Mustervorlage einer lernenden Regel: Experimentierklausel mit Sunset, vorab festgelegten Erfolgsmaßen und Kontrollbedingung.“ Parallel wird die Fehlerkorrektur-Latenz des Labs selbst gemessen (F16).

### 5.3 Was ruht oder entfällt

- **P4 Planetare Grenzen: ruht.** Die Wichtigkeit ist unbestritten. Die Fragen F17–F19 erreichen aber höchstens 100, weil die Hebel in Technik und Energiesystemen liegen und IEA, IPCC, RAND und GovAI stark besetzt sind [S, Q19, Q20]. Wiederaufnahme, wenn ein konkreter Mechanismus-Zuschnitt mit T ≥ 4 auftaucht, etwa die Allmende-Governance einer globalen Ressource als Testfall für Programm A oder B.
- **P5 Bildung: als eigenes Programm aufgelöst.** F15 lebt als Unterfrage in D weiter. Ohne Feldexperimente ist T gering. Den Anschluss an Human-Core/Mycelium behandelt das Lab wie jede andere Idee des Kurators, also ohne Vorrang.
- **P2 Kollektive Intelligenz:** geht in C (Erkennen) und D (Entscheiden) auf. Der Begriff war zu weit für eine Top-Frage.
- **P3 Wirtschaft nach der Arbeit:** geht in A (Macht) und B (Erträge) auf.

### 5.4 Entscheidung zu P1 Compute-Allmende: **zusammenlegen** (mit B), nicht fortsetzen, nicht verwerfen

**Gründe.**
1. **Die Kernfrage von P1 ist richtig, aber zu eng gerahmt.** „Wie fließen KI-Erträge in Gemeingüter?“ ist ein Spezialfall des Kanalvergleichs in B. Das Red-Team aus Zyklus 002 bemängelte zu Recht, dass P1 das *Ob* als gegeben setzt [V, Zyklus 002 Red-Team]. In B muss jeder Kanal gegen „gar nicht umverteilen“ und gegen „über bestehende Steuern“ antreten.
2. **Die Verteilschicht mit Router und Gutscheinen wird eingestellt.** F14 erreicht 72 Punkte. Das Red-Team hat den Simulator zweimal als vorgearbeitet eingestuft (COCM, MACI, Pairwise Subsidies) [V]. Die Gründeridee bekommt nach Verfassung und Auftrag keinen Vorrang.
3. **Die geleistete Arbeit ist wertvoll und wird abgeschlossen, nicht verworfen.** Ein einziger Schritt fügt die Gegenpositionen ein (Material liegt im Red-Team-Bericht), markiert Abschnitt 1.4 als „nicht kreuzgeprüft“ und veröffentlicht das Papier als „Stand der Forschung P1, abgeschlossen“. Das kostet wenig und erzeugt ein veröffentlichungsfähiges Artefakt mit Chance auf externe Nutzung. Kein neuer Rechercheaufwand.
4. **Die offenen Probleme wandern weiter:**
   - **OP6** (glaubwürdige Selbstbindung), **OP7** (Inzidenz) und **OP8** (Bemessungsgrundlage) gehen nach **B**. Sie sind Bausteine des Kanalvergleichs.
   - **OP5** (Wirkungsmessung) geht nach **D**. Er ist methodisch dieselbe Frage wie die Experimentierklausel.
   - **OP1–OP4** und **OP9–OP12** werden archiviert.

### 5.5 Empfohlene Reihenfolge

| Zyklus | Hauptspur | Zweite Spur (wenn Budget) | Begründung [E] |
|---|---|---|---|
| 004 | **A / F9**: Lückencheck (≥ 3 Anbieter, ≥ 2 Suchen pro „offen“), Synthese, Gegenpositionen | P1-Abschluss (ein Schritt, siehe 5.4) | Höchster Score. F9 rahmt B und C: Ohne Hebel nützen gute Kanäle und Prüfinstitutionen nichts. Der P1-Abschluss kostet fast nichts. |
| 005 | A / F9: formales Modell und Ersatzhebel-Matrix, Red-Team aus anderer Modellfamilie | **C / F4**: Replikations-Pilot (2–3 Studien) | F4 liefert das schnellste externe Signal (Antwort von Autoren) und schärft die Prüfmaschine des Labs. |
| 006 | A abschließen und veröffentlichen | C / F4 Mechanismus-Design | |
| 007–008 | **B / Kanalvergleich** (baut auf A und P1 auf) | C / F1 | B ist politisch heiß (P = 5). Erst wenn A die Machtfrage geklärt hat, kann B Kanäle nach Robustheit statt nach Lager bewerten. |
| ab 004 laufend, Hauptspur ab 009 | **D / F16**-Selbstmessung (Fehlerkorrektur-Latenz des Labs), danach F6 | | Die Selbstanwendung kostet je Zyklus nur eine Messzeile und verbessert die Zielfunktion „Verbesserung“. |

**Agenda-Revision.** Nach LOOP im Zyklus 008 (durch 4 teilbar). Früher nur, wenn das Red-Team F9 nach Lückencheck als „schon gelöst“ einstuft.

---

## 6. Offene Punkte für Red-Team und Verfassungswächter

1. **Lückencheck unvollständig.** Die N-Werte von F9, F12 und F16 beruhen auf je einer Suche. Vor Zyklus 004 sind nachzuprüfen: Acemoglu/Robinson und Acemoglu/Johnson (Machtbalance und Technologie); Ross bzw. Haber/Menaldo (Rentierstaat); das Programm „Gradual Disempowerment“ von ACS Prague; Workshop Labs (Drago); Forethought; Arbeiten zu „AI and democracy“ bei Brookings, Ada Lovelace Institute und Berggruen.
2. **Grundsatz 7.** F9, F12 und F13 sind die Fragen mit dem höchsten Lagerrisiko. Prüfauftrag: Ist schon die Rahmung „Rückkopplungen werden gekappt“ eine parteiische Prämisse? Gegenposition: Märkte und Wohlstandseffekte stärken Bürger auch ohne Arbeitshebel, etwa über Konsumentensouveränität, billige Güter und Exit. Diese Gegenposition gehört als gleichwertige Hypothese in A.
3. **Interessenkonflikt.** Die Aussagen zu OpenAI, Altman und Korinek (Q11, Q12, Q17) sind von einem Anthropic-Modell aus Suchzusammenfassungen erstellt. Kreuzprüfung durch eine andere Modellfamilie steht aus.
4. **Prioritätshypothese (1.6)** ausdrücklich angreifen: Ist „Rückkopplung kappen“ wirklich wichtiger als „Werkzeug verbessern“?

---

## Quellen

Alle [S]: Suchzusammenfassungen und Abstract-Auszüge vom 01.12.2026, Volltexte nicht gelesen.

- **Q1** Kulveit, Douglas, Ammann, Turan, Krueger, Duvenaud: *Gradual Disempowerment* / *Position: Humanity Faces Existential Risk from Gradual Disempowerment*, ICML 2025. https://arxiv.org/abs/2501.16946 ; https://proceedings.mlr.press/v267/kulveit25a.html
- **Q2** Davidson, Finnveden, Hadshar: *AI-Enabled Coups: How a Small Group Could Use AI to Seize Power*, Forethought, April 2025. https://forethought.org/research/ai-enabled-coups-how-a-small-group-could-use-ai-to-seize-power
- **Q3** Drago, Laine: *The Intelligence Curse*, 2025. https://intelligence-curse.ai/intelligence-curse.pdf
- **Q4** Hackenburg, Tappin et al.: *The Levers of Political Persuasion with Conversational AI*, Science, Dez. 2025. https://arxiv.org/abs/2507.13919 ; https://www.ox.ac.uk/news/2025-12-11-study-reveals-how-conversational-ai-can-exert-influence-over-political-beliefs
- **Q5** Reuters Institute: *Digital News Report 2025*. https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2025/dnr-executive-summary ; https://yougov.com/articles/52379-three-key-findings-from-the-2025-digital-news-report
- **Q6** *Large language models reduce public knowledge sharing on online Q&A platforms*, PNAS Nexus. https://discovery.ucl.ac.uk/10202775/1/Large%20language%20models%20reduce%20public%20knowledge%20sharing%20on%20online%20Q%26A%20platforms.pdf ; Gegenbefund: https://blog.pragmaticengineer.com/are-llms-making-stackoverflow-irrelevant/
- **Q7** Wikipedia und ChatGPT (MIT). https://arxiv.org/abs/2503.00757
- **Q8** KI-Texte in der Begutachtung (Pangram/ICLR 2026, NeurIPS-Zahlen), über Sekundärquellen. https://letsdatascience.com/news/ai-generated-papers-overwhelm-academic-peer-review-63f4b506/ ; https://www.chemistryworld.com/news/when-it-comes-to-correcting-the-scientific-record-chemists-prefer-to-have-a-quiet-word/4022253.article
- **Q9** REPRO-Bench: https://arxiv.org/abs/2507.18901 ; ReplicatorBench: https://arxiv.org/abs/2602.11354 ; Kohler et al. (ETH, 2026): https://arxiv.org/html/2604.21965v1
- **Q10** C2PA-Analysen: https://eprint.iacr.org/2026/804 ; https://arxiv.org/abs/2604.24890 ; https://arxiv.org/html/2603.02378 ; RAND: https://www.rand.org/pubs/commentary/2025/06/overpromising-on-digital-provenance-and-security.html
- **Q11** Korinek, Lockwood: *Public Finance in the Age of AI: A Primer*, NBER w34873 / Brookings, Dez. 2025. https://www.nber.org/papers/w34873 ; https://www.brookings.edu/articles/public-finance-age-ai-primer
- **Q12** Offenlegung Korinek / Anthropic, Brookings-Seite zu Q11 (wie oben).
- **Q13** Hadfield, Clark: *Regulatory Markets*. https://arxiv.org/abs/2304.04914 ; Hadfield 2026: https://www.arxiv.org/pdf/2602.01474
- **Q14** Habermas Machine und Kritik: https://ojs.aaai.org/index.php/AIES/article/view/36687 ; https://knightcolumbia.org/content/can-ai-mediation-improve-democratic-deliberation ; https://cacm.acm.org/blogcacm/computation-and-deliberation-the-ghost-in-the-habermas-machine
- **Q15** KI-Delegierte: Lavi, *One Person, One Bot*: https://arxiv.org/abs/2504.01039 ; Novelli, Floridi et al.: https://papers.ssrn.com/abstract=5190735 ; HABERMOLT: https://arxiv.org/html/2605.24413
- **Q16** Geldpolitik und KI: Fornaro/Wolf: https://econ-papers.upf.edu/papers/1943.pdf ; IWF-Note 2026/002: https://www.imf.org/-/media/files/publications/imf-notes/2026/english/insea2026002.pdf ; Bank of Canada SAP 2026-4: https://www.bankofcanada.ca/2026/03/staff-analytical-paper-2026-4/ ; Brainard: https://www.hks.harvard.edu/centers/mrcbg/programs/growthpolicy/artificial-intelligence-structural-shifts-and-monetary-policy
- **Q17** Bürgerkapital-Debatte: https://qz.com/us-government-ai-equity-stakes-public-wealth-fund ; https://gizmodo.com/bernie-sanders-new-ai-bill-would-pay-americans-1000-a-year-2000773754 ; Nayebi: https://arxiv.org/abs/2505.18687 ; Berggruen UBC: https://aihumanityclass.github.io/docs/berggruen-ubc.pdf (Zahlen wie 50 % und 7 Bio. USD unbestätigt)
- **Q18** Bastani et al.: *Generative AI without guardrails can harm learning*, PNAS 122(26), 2025. https://papers.ssrn.com/abstract=4895486 ; https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html
- **Q19** IEA: *Energy and AI* (2025) und Update. https://www.iea.org/reports/energy-and-ai/executive-summary ; https://iea.org/reports/key-questions-on-energy-and-ai/executive-summary
- **Q20** Verifikation von KI-Abkommen: https://aigi.ox.ac.uk/wp-content/uploads/2025/07/Verification-for-International-AI-Governance.pdf ; https://arxiv.org/abs/2505.03742 ; https://arxiv.org/html/2604.04712
- **Q21** Prosocial Ranking Challenge. https://arxiv.org/abs/2603.19626 ; https://rankingchallenge.substack.com/p/its-possible-to-reduce-polarization
- **Q22** Lernfähigkeit von Verwaltungen: IIPP Public Sector Capabilities: https://discovery.ucl.ac.uk/10196650/1/Puttick_the_landscape_of_public_sector_capacity_iipp_pr_2024.02.pdf ; OECD STI Outlook 2025: https://www.oecd.org/en/publications/oecd-science-technology-and-innovation-outlook-2025_5fe57b90-en/full-report/tools-for-agility-actionable-strategic-intelligence-and-policy-experimentation_288971cb
- **Lab-intern [V]:** `CONSTITUTION.md` (v0.2), `PROGRAMME.md` (v1), `LOOP.md` (v0.3), `cycles/002/p1-stand-der-forschung.md`, `cycles/002/red-team.md`, `cycles/002/retro.md`.
