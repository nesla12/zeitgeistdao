# Red-Team-Bericht zu P1 "Stand der Forschung" (Zyklus 002)

Rolle: Red-Team · Artefakt: `p1-stand-der-forschung.md` (nicht verändert) · Recherche: 6 Websuchen (Budget 10). Aussagen aus Suchzusammenfassungen sind hier selbst nur [S] und vom Prüfer zu verifizieren.

**Gesamturteil:** Das Papier ist handwerklich sauber (Quellenlegende, ehrliche Lücken). Seine Schwäche ist strategisch: Es setzt die Prämisse "Umverteilung von KI-Erträgen ist wünschenswert und machbar" als gegeben und rahmt nur das *Wie*. Gegenpositionen zum *Ob* fehlen fast vollständig. Die Empfehlung für Zyklus 003 beruht außerdem auf einer teilweise veralteten Problemlage (OP3 ist zum Teil schon gelöst oder in der Literatur weit bearbeitet).

---

## 1. (Schwer) Fehlende Gegenpositionen zum "Ob": Das Papier ist einseitig pro-Abgabe

**Befund.** Alle Quellen sind Befürworter oder Instrumentenbauer (Windfall Clause, Korinek/Lockwood, Irwin et al., Altman, Sastry). Skeptische ökonomische Stimmen kommen nicht vor, obwohl sie leicht auffindbar sind:
- Brookings (Taxing AI-Reihe) argumentiert nach Suchergebnis: Eine Compute-Steuer entmutigt genau das Training, das Modelle besser macht, und die Basis schrumpft mit steigender Effizienz. Eine Windfall-Steuer verzerrt dagegen weniger [S].
- Cato (zit. Brian Albrecht): Eigenschaften von KI-Kapital (hohe Substituierbarkeit, mobiles Kapital) sind genau die, die Kapitalbesteuerung kontraproduktiv machen; die Basis sei zu klein und zu elastisch [S].
- Brookings/TPC: "AI-Steuer-Debatte verfehlt die eigentliche Frage", nämlich wie Kapital generell besteuert wird, nicht eine Sondersteuer auf KI [S].
- Die Windfall-Clause-Autoren räumen selbst ein, dass Besteuerung gegenüber einer privaten Klausel womöglich vorzuziehen ist und dass Umgehung über Buchhaltung ein Hauptproblem sei [S]. Das Papier zitiert das Abstract, nicht diese Selbstkritik.
- Das Papier zitiert Korineks Hardware-Warnung (Q11b), macht daraus aber nur "Fehlermodus" in Familie D, nicht eine eigene Position.

Weitere fehlende Schulen:
- **Libertär/marktorientiert:** Wettbewerb und fallende Preise verteilen KI-Nutzen bereits (Konsumentenrente); Abgaben sind eine Wette gegen diesen Kanal. Nirgends erwähnt.
- **Global South:** Brookings nennt: nur 32 Länder hosten KI-Rechenzentren, Afrika und Lateinamerika zusammen ca. 3 % der Kapazität [S]. Literatur zu "digital colonialism/extractivism" und Benefit-Sharing-Tests (Allokation, Kostentragung, Mitsprache, Kapazitätsaufbau) existiert [S]. Das Papier denkt EU/USA/Alaska und Melderegister. Ein "Bürger"-Gutschein mit Melderegister schließt per Konstruktion Menschen ohne Register aus, und eine nationale Token-Abgabe verteilt an Länder mit Rechenzentren und Nutzern, nicht an die, die Daten und Datenarbeit liefern.
- **Degrowth/Ökologische Ökonomie:** Compute ist Energie- und Wasserverbrauch. Eine Allmende, die *mehr* Compute verteilt (OP9, Familie C), ist aus dieser Sicht Teil des Problems. P4 (Planetare Grenzen) wird nicht einmal gestreift. Auch Ostrom wird nur für die Governance genutzt, nicht für ihr Kernthema (Ressourcengrenzen).
- **Gewerkschaften/Arbeitsseite:** Die Frage "wer bekommt die Erträge" wird nur als Staat-Firma-Bürger gedacht. Tarifliche Beteiligung, Mitbestimmung, Arbeitszeitverkürzung und Datenarbeiter-Rechte fehlen komplett. Im deutschen/italienischen Kontext des Kurators ist das eine auffällige Lücke.
- **AI-Safety-Gegenposition:** Sastry et al. selbst (Q2) nutzen Compute-Konzentration als *Sicherheitshebel* (Detektierbarkeit, Abschaltbarkeit). Eine Compute-Allmende, die Rechenkapazität breit streut, untergräbt nach der Literatur Detektierbarkeit und erhöht Proliferationsrisiko [S: arXiv 2507.07765 und Proliferations-Papier]. Das Papier zitiert Sastry nur für "Machtkonzentration im Topf" und verschweigt, dass dieselbe Quelle die entgegengesetzte Zielrichtung stützt. Das ist der gravierendste Auslassungsfehler, weil er die Kernfrage P1 betrifft (Zielkonflikt Sicherheit vs. Verteilung).

**Änderung.** Neuer Abschnitt "1.8 Gegenpositionen" (je 3-5 Sätze, mit Primärquelle): (a) Ökonomie-Skepsis (Brookings, Cato, Windfall-Selbstkritik), (b) Marktkanal/Libertär, (c) Safety-Spannung (Sastry, Pilz/Heim/Brown), (d) Global South, (e) ökologisch, (f) Arbeit. Konsequenz in Kurzfassung und Familien-Tabelle: Spalte "stärkster Einwand". Grundsatz 7 (Wertepluralismus) verlangt das ausdrücklich. Außerdem neues offenes Problem OP13: "Sicherheit vs. Verteilung: Unter welchen Bedingungen widerspricht eine Compute-Allmende Compute-Governance?"

## 2. (Schwer) Offene Probleme: OP3 und OP1 sind nicht so offen, wie dargestellt; Vorarbeiten fehlen

**Befund (kurze Suche).**
- **OP3 (Absprachefestigkeit):** Pairwise Coordination Subsidies (Buterin, ethresear.ch), Pairwise Discounting/COCM (Miller, Weyl, Erichsen, "Beyond Collusion Resistance", 2022/23) mit Beweis im Anhang, dass COCM die Kollusionstoleranz-Bedingungen erfüllt [S], und MACI (PSE) mit Receipt-Freeness/Kollusionsresistenz über ZK-Beweise [S]. Das Papier nennt COCM nur als Gitcoin-Praxis und MACI gar nicht. Der Vorschlag "geheime Abgabe mit späterer Änderungsmöglichkeit" in OP3 *ist* im Kern MACIs Mechanismus (Re-Voting mit Schlüsselwechsel, gefälschte Quittung), nur ohne Krypto. Das Papier benennt diese Vorlage nicht. Gleichzeitig kritisch: MACI braucht einen ehrlichen Koordinator, und Foren weisen auf Zwei-Parteien-Berechnung als Umgehung hin [S]. Die *echte* offene Frage ist daher: Was bleibt von MACI-artiger Kollusionsresistenz, wenn man auf Krypto verzichtet und Koordinator = Staat/Lab ist? Das ist anders gestellt als OP3 jetzt.
- **OP1 (Identität ohne Krypto):** Es gibt eine ausgebaute Literatur: Ford, Pseudonym Parties (arXiv 2011.02412, Inklusion/Privacy/Sybil-Vergleich), Review subjektiver Sybil-Abwehr/Web of Trust (arXiv 2008.05300), BrightID, und 2026-Preprints zu formalisierten Proof-of-Personhood-Funktionalitäten und Threshold-OPRF-Registern [S]. Das Papier behandelt OP1 als weißen Fleck. Der "Vergleich von Identitätsankern" in OP1 ist teilweise schon Fords Arbeit. Das widerspricht Grundsatz 1 der Verfassung (zuerst suchen, was existiert).
- **Wohlgestelltheit:** OP2 ("minimiert gleichzeitig Plutokratie und Sybil-Anreize") ist als Zielfunktion nicht wohlgestellt, weil zwei konkurrierende Ziele nicht gleichzeitig minimiert werden können (es gibt eine Pareto-Menge). Das Papier löst das später selbst (Pareto-Darstellung), die Formulierung der Frage sollte es aber auch tun.
- **Unterschiedliche Natur:** OP6 ist Rechtsvergleich, OP12 Marktforschung, OP10 begrifflich. Nur etwa die Hälfte ist "Mechanism Design"; "12 offene Probleme" suggeriert eine Einheitlichkeit, die nicht vorliegt. Es fehlen außerdem die größten Probleme: Legitimität (wer darf den Topf definieren), Wirkungsmessung der Gemeingüter selbst (OP5 mischt Mechanismus-Evaluation und Wirkungsevaluation) und die Safety-Frage (siehe 1).

**Änderung.** Pro OP eine Zeile "Stand der Lösungen" mit Primärquellen (COCM-Paper, MACI-Docs, Ford 2020, Pairwise-Subsidy-Thread, Proof-of-Personhood-Review). OP3 umformulieren: "Wie viel Kollusionsresistenz bietet ein Gutscheinsystem mit vertrauenswürdigem Koordinator ohne ZK, verglichen mit MACI/COCM?" OP1 umformulieren: "Empirischer Vergleich bekannter Identitätsanker (Ford, BrightID, Melderegister) für das Gutschein-Setting". OP2 als Pareto-Frage formulieren.

**Höchster Hebel unter den 12:** nicht OP2/OP3, sondern **OP5 (Wirkungsmessung) in Verbindung mit OP6**. Begründung: (i) Jeder Verteilmechanismus ist wertlos, wenn niemand weiß, ob das verteilte Geld Wirkung hat; Optimism konnte das nach zwei Jahren nicht zeigen [V, Q15]. (ii) Es ist der einzige OP, der die Zielfunktion der Verfassung (Signal "Verbesserung") direkt trifft. (iii) Der Hebel gilt unabhängig davon, ob die Verteilschicht je gebaut wird. Wenn ein einziger OP gewählt werden muss: OP5. Zweitrangig, aber unterschätzt: OP7/OP8 (Inzidenz und Bemessung), weil die Brookings/Cato-Kritik (Punkt 1) genau hier ansetzt und von ihr abhängt, ob P1 überhaupt Geld sieht. Das Papier hält sie für "datenabhängig, nicht empfohlen"; ein Modell mit öffentlichen Preisdaten und Sensitivitätsbereichen ist aber möglich.

## 3. (Mittel-Schwer) Empfehlung Zyklus 003 (OP2+OP3-Simulation): nicht die beste Verwendung, wie formuliert

**Befund.**
1. **Vorarbeiten decken einen großen Teil ab** (siehe Punkt 2). Ein Simulator "Ausgabe-Regel × Verteil-Regel × Angriff" riskiert, COCM/Pairwise-Subsidies-Ergebnisse nachzubauen, ohne gegen sie zu validieren. Der Neuheitsanspruch ("kaum formal untersucht" [A]) ist laut Papier selbst ungeprüft (Lückencheck "steht aus"). Die Empfehlung wird also vor dem Lückencheck ausgesprochen, den LOOP v0.2 verlangt.
2. **Garbage-in-Problem:** Eine Agentensimulation prüft nur Angriffe, die der Modellierer einbaut. Die interessanten Angriffe (soziale Absprachen, Legitimitätsverlust, Projektqualität) sind genau die, die sich nicht parametrisieren lassen. Die Prüfung "Red-Team aus anderer Familie sucht Angriffe, die das Modell nicht abbildet" ist die richtige Antwort, löst aber das Grundproblem nicht: Ergebnisse gelten nur für das Modell. Das Papier warnt selbst, dass Identität das Fundament ist, und nimmt sie dann als Annahme (OP1) aus der Simulation heraus. Damit steckt der wichtigste Parameter in der Annahme.
3. **Lab-Zweck:** Das Programm verlangt "Mechanismen, mit denen Gesellschaften erkennen, entscheiden, finanzieren und lernen". Der Simulator ist ein Baustein für einen Mechanismus, der (a) eine Token-Abgabe voraussetzt, die laut Punkt 1 politisch und ökonomisch umstritten ist, und (b) eine Gutscheinstruktur, für die es keine Nachfrage gibt (kein Ankerkunde, Staat, Topf). Das Risiko: ein technisch gutes Artefakt ohne Nutzung. Das externe Nutzungssignal (Verfassung) ist unwahrscheinlich, weil die Zielgruppe (QF/Mechanism-Design-Forschung) eigene Simulatoren hat (cadCAD, Gitcoin-Tools [A], nicht geprüft).
4. **Reihenfolge:** Das Papier erwähnt Participatory-Budgeting-Literatur als fehlend (H4) und empfiehlt dennoch, Zyklus 003 zu starten, ohne sie nachzuholen.

**Bessere oder gleichwertige Alternativen mit mehr Hebel [E]:**
- **A (empfohlen): Zyklus 003a "Gegenpositionen und Lückencheck" plus Entscheidungsgrundlage.** Ein kurzer Zyklus: Gegenpositionen-Abschnitt (Punkt 1), Lückencheck zu COCM/MACI/Pseudonym Parties/PB, Wirkungsmess-Design (OP5). Danach erst eine Entscheidung, ob ein Simulator noch Neues bringt. Ergebnis ist ein *gestraffter, unangreifbarer* P1-Stand, der als Referenz taugt (Nutzungssignal wahrscheinlicher als beim Simulator).
- **B: OP5+OP7 als gemeinsames Artefakt "Was wäre die Abgabe wert und woran merkt man, ob sie wirkt?"** Back-of-envelope-Modell mit offenen Daten (Preise, Umsätze, Inzidenz-Bandbreite, Brookings/Cato-Gegenrechnung), plus Messdesign. Trifft die Frage, ob P1 überhaupt trägt, vor dem Bau des Verteilmechanismus. Das ist eine Go/No-Go-Frage für das ganze Programm und deshalb höhere Informationsausbeute pro Euro.
- **C: Rolle für den Simulator behalten, aber verengen:** nur als *Reproduktion und Erweiterung* von COCM und Yu et al. (Q18) im Krypto-freien Setting, mit Validierung gegen deren Ergebnisse. Dann ist es eine Erweiterung (Grundsatz 1), nicht Neubau.

**Änderung.** Abschnitt 5 umschreiben: Primärempfehlung A (oder B), Simulator als Option C mit Bedingung "Lückencheck bestanden". Erfolgskriterium "externe Nutzung bis Ende Zyklus 004" durch ein vorab festgelegtes Signal ersetzen (z. B. Antwort von mindestens zwei benannten Fachpersonen mit Kommentar).

## 4. (Mittel) Interessenkonflikt: Abschnitt 1.4 und Familie B

**Befund.** Der Hinweis auf den Konflikt steht korrekt am Anfang. Gut. Inhaltlich ist das Papier eher *zu kritisch-neutral* bei OpenAI und *zu mild* bei Anthropic, mit zwei strukturellen Verzerrungen:
- **Asymmetrie der Tiefe.** OpenAI: Chronologie von Strukturumbau, Zahlen, "Lehrstück", und implizite Kritik ("Selbstbindungen werden neu verhandelt"). Anthropic: eine Beschreibung des LTBT aus der *Selbstdarstellung* (Q3, Anthropic-Blog) mit einer einzigen eigenen Warnung (Failsafe, "Governance- nicht Verteilmechanismus"). Fehlend: unabhängige Analysen (Rechts- und Governance-Kritik am LTBT, z. B. dass Treuhänder vom Unternehmen selbst bestimmt werden und ihre Rechte per Aktionärs-Supermehrheit änderbar sind; wer sind die Treuhänder; Investor-Strukturen von Anthropic (große Cloud-Partner, Amazon/Google), die für die Frage "wer bekommt die Erträge" relevanter sind als der Trust). Das Papier erwähnt die Cloud-Investoren Anthropics nicht, bei OpenAI aber Microsoft (27 %). Das ist ungleich.
- **Primärquelle der Betroffenen.** Q3 ist eine Anthropic-Seite, Q4/Q5 OpenAI-Seiten. Für einen *Frontier-Labor-Vergleich* fehlen Dritte (Vertragsanalyse, Aufsichtsbehörden, Presse mit eigener Recherche). Q5b sind Sekundärmedien, die Anthropic-Seite hat kein Pendant.
- **Familie B Wirkung.** "Ecosia/Patagonia zahlen real [S]" stützt sich auf Selbstauskünfte; die Zeile "Frontier-Labore: zu früh" ist fair, übergeht aber, dass beide Frontier-Labore *Wettbewerber* der Allmende-Idee sein können (freiwillige Zusagen als Argument gegen verbindliche Abgaben). Das Papier nennt diesen strategischen Anreiz nicht.
- **Familie F (NAIRR):** Anthropic und OpenAI sind als Partner genannt, das Papier bewertet Compute-Spenden ohne Prüfung als Marketing [A]. Das ist unbelegt und für beide Firmen potenziell unfair, ohne Beleg aber auch kein gezielter Vorteil.
- **Namensnennung des Konflikts bei Korinek:** Positiv: Er wird erwähnt (Sitz im Anthropic Advisory Council). Bei Altman (Q6) und Windfall-Clause-Autoren (FHI, Effective-Altruism-Umfeld, teils Verbindungen zu OpenAI und Anthropic) fehlt eine gleichartige Offenlegung.

**Änderung.** (a) In 1.4 einen Absatz "Quellenlage Frontier-Labore": Unabhängige Analysen zu LTBT und OpenAI Foundation ergänzen oder die Lücke ausdrücklich benennen; Investorenstruktur beider Firmen symmetrisch darstellen. (b) Gleiche Tiefe: Satz zur Kritik am LTBT (Ernennung, Failsafe, Durchsetzbarkeit, keine Verteilfunktion, Wettbewerbsdruck). (c) Interessenoffenlegung für alle Autorengruppen mit Labor-Bezug, nicht nur Korinek. (d) Prüfer einer anderen Familie (nicht Anthropic) ausdrücklich verpflichten, Abschnitt 1.4 und 2.B zu bewerten; Ergebnis im Prüfprotokoll.

## 5. (Mittel) Prämisse der Gründeridee und "Übertragbarkeit": Kernthese (3.4) ist ungeprüft [E]

**Befund.** Der stärkste Satz des Papiers ("Skalierbar ist die Verteilschicht, nicht der Router") ist [E] und gilt nur, wenn (i) ein Staat eine Token-Abgabe einführt (Punkt 1: umstritten, Familie D "keine Umsetzung bekannt"), (ii) Gutscheine als Verteilform gegenüber normalen Haushaltsprozessen Vorteile haben (nirgends begründet; das Papier vergleicht nicht mit der Baseline "Parlament/Fachjury/Fonds"), und (iii) Seattle-Erfahrung (4,7 % Beteiligung, verzerrt, nur [S]) übertragbar ist. Das Papier zeigt selbst, dass Seattle *negativ* wirkt, und folgert dennoch "stärkstes Argument". Die Kontrollbedingung (Gleichverteilung, Fachjury) taucht erst in OP5 auf. Es fehlt auch die Gegenfrage: Warum ein neues Verteilverfahren, wenn deliberative Verfahren (Bürgerräte, Losverfahren, Participatory Budgeting) mit geringerem Sybil-Risiko existieren? H4 ist ausdrücklich "nicht gelesen". Die plausibelste Konkurrenz zur eigenen These fehlt also genau dort, wo sie am stärksten ist.

**Änderung.** Vergleichsbaseline in Abschnitt 3.4 und 5 einführen: "Gutschein vs. Fachjury vs. Los/Bürgerrat vs. Parlament". Nur wenn Gutscheine in mindestens einer Dimension dominieren, ist der Simulator sinnvoll. Zusätzlich: Seattle-Bericht über Sekundärabruf nicht für die Hauptthese nutzen (Q19 ist [S], Hauptbericht 403); Schlüsselzahlen als ungeprüft kennzeichnen oder nachholen.

## 6. (Leicht-Mittel) Methodik- und Belegprobleme, die das Papier selbst offenlegt, aber nicht gewichtet

**Befund.**
- Mehrere tragende Aussagen stehen auf [S] oder [A]: Ostrom (Q13), Seattle (Q19), Korinek-Details (Q11b), Patagonia (Q22), Familie G fast leer. Die Kurzfassung (Abschnitt 0) enthält die [V]-Marker nur teils und macht aus Abstracts "[V]". Das erweckt in der Kurzfassung höhere Sicherheit, als der Text trägt (Grundsatz 3, "Unsicherheit wird benannt, nicht geglättet"). Beispiel: Punkt 5 der Kurzfassung ("[V/S]" für Q14-Q19) und Punkt 1 ("[V, Q2]" für ein Abstract-Zitat).
- Zahlen wie "$130 Mrd.", "$25 Mrd." sind [V], aber ohne Datum der Bewertung im Text, was bei Bewertungen relevant ist.
- "Windfall Clause: keine Auszahlung bekannt [A]", "Token-Steuer: keine Umsetzung [A]": Negativbehauptungen ohne Suche. Bei knapp 40 Quellen ein unvermeidbarer, aber nicht gewichteter Punkt.
- Die Zahl "25 Such- und Abrufvorgänge" für ein Programm dieser Reichweite ist knapp; die Kurzfassung sollte das als Reifegrad ("Orientierungsstand") kennzeichnen.

**Änderung.** Kurzfassung mit Reifegrad-Zeile: "Dies ist eine Orientierung, keine Literaturübersicht (25 Vorgänge, 8 Familien, 3 Primärquellen nicht abrufbar)". [V]-Markierung nach Abstract-/Volltext trennen ([V-A] vs. [V-F]). Negativbehauptungen im Tabellenkopf als "nicht gefunden in 25 Vorgängen" formulieren, nicht als Tatsache.

---

## Zusammenfassung der Prioritäten

| # | Schwere | Kern | Änderung |
|---|---|---|---|
| 1 | schwer | Gegenpositionen zum "Ob" fehlen (Ökonomie, Safety, Global South, Ökologie, Arbeit, Markt) | Abschnitt 1.8 + OP13 |
| 2 | schwer | OP1/OP3 teils schon gelöst (COCM, MACI, Ford); OP2 schlecht gestellt; Hebel liegt bei OP5 | "Stand der Lösungen" je OP, OP umformulieren, OP5 priorisieren |
| 3 | mittel-schwer | Simulator OP2+OP3 nicht beste Verwendung; Lückencheck fehlt | 003a Lückencheck/Gegenpositionen, Alternative B (OP5+OP7), Simulator nur als Erweiterung |
| 4 | mittel | Anthropic vs. OpenAI asymmetrisch behandelt; keine unabhängigen Quellen zum LTBT | Symmetrie, Drittquellen, Offenlegung, Prüfer anderer Familie |
| 5 | mittel | Kernthese 3.4 [E] ohne Baseline-Vergleich (Jury, Los, PB) | Baseline in 3.4 und 5 |
| 6 | leicht-mittel | Kurzfassung glättet Unsicherheit | Reifegrad-Zeile, [V]-Differenzierung |

## Verdikt zu Zyklus 003

**Nicht freigeben wie geschrieben.** Der Simulator (OP2+OP3) kommt zu früh, bevor Lückencheck (COCM, MACI, Pseudonym Parties, PB) und Gegenpositionen erledigt sind. Vorschlag: Zyklus 003 als kurzer Doppelschritt: (1) Gegenpositionen + Lückencheck, (2) OP5/OP7 als Go/No-Go-Modell ("trägt P1 ökonomisch, und wie misst man Wirkung?"). Der Simulator bleibt Option, aber nur als validierte Erweiterung bestehender Arbeiten.

## Quellen dieses Berichts (alle nur über Websuche, [S])
- Pairwise Coordination Subsidies: https://ethresear.ch/t/pairwise-coordination-subsidies-a-new-quadratic-funding-design/5553
- COCM (Gitcoin): https://gitcoin.co/blog/wtf-is-cluster-matching-qf ; Paper-Zusammenfassung https://ethresear.ch/t/collusion-resistance-and-plurality-in-quadratic-mechanisms-paper-summary/14545
- MACI: https://maci.pse.dev/docs/introduction ; https://ethresear.ch/t/minimal-anti-collusion-infrastructure/5413
- Proof of Personhood: https://arxiv.org/pdf/2011.02412 ; https://arxiv.org/pdf/2008.05300 ; https://eprint.iacr.org/2026/1725 ; https://eprint.iacr.org/2026/333
- Ökonomie-Kritik: https://www.brookings.edu/research/taxing-artificial-intelligence/ ; https://www.brookings.edu/articles/ai-tax-debate-misses-the-threat-thats-already-here/ ; https://www.cato.org/blog/ai-panic-producing-terrible-tax-ideas ; https://fortune.com/2026/06/05/sam-altman-vinod-khosla-ai-tax-wrong-tax-foundation/ ; https://www.nber.org/system/files/chapters/c15323/c15323.pdf
- Global South: https://www.brookings.edu/articles/how-to-bridge-the-global-ai-divide/ ; https://arxiv.org/pdf/2102.01265 ; https://arxiv.org/pdf/2410.14230
- Safety/Konzentration: https://arxiv.org/html/2507.07765 ; https://ar5iv.labs.arxiv.org/html/2412.13821 ; https://ojs.aaai.org/index.php/AAAI/article/download/34971/37126
