# P1 Compute-Allmende: Stand der Forschung, Mechanismen, offene Probleme

Zyklus 002 · Programm P1 · Rolle: Ersteller · Stand: 01.12.2026 · Status: **Entwurf, nicht freigegeben** (geht an Prüfer und Red-Team)

**Kernfrage P1:** Wie lassen sich die Erträge und die Rechenkapazität fortgeschrittener KI so organisieren, dass ein Teil systematisch in Gemeingüter und in die Fähigkeit der Gesellschaft fließt, sich selbst zu verbessern?

## Legende und Methode

- **[V]** Primärquelle in diesem Zyklus selbst gelesen (Originalseite, Abstract, Gesetz, Organisationsdokument). Bei Abstracts heißt [V]: das Abstract wurde gelesen, nicht das ganze Papier.
- **[S]** Sekundärquelle oder Zusammenfassung einer Suchmaschine. Kann stimmen, ist aber nicht selbst geprüft. Zahlen mit [S] dürfen nicht in Scores einfließen (LOOP v0.2).
- **[A]** Annahme oder Allgemeinwissen des Erstellers, in diesem Zyklus nicht belegt.
- **[E]** Eigene Schlussfolgerung des Erstellers. Keine Tatsachenbehauptung, sondern Argument. Darf und soll angegriffen werden.

Rechercheumfang: 25 Such- und Abrufvorgänge. Drei Primärquellen waren nicht abrufbar (HTTP 403 bzw. Wartungsseite): Ostroms Nobelvortrag, der Seattle-Bericht 2023, die Patagonia-Eigentumsseite. Die betroffenen Aussagen sind deshalb [S]. Nicht gelesen wurden die Volltexte der zitierten Papiere. Wo eine Aussage über deren Inhalt über das Abstract hinausgeht, steht [S].

Interessenhinweis: Der Ersteller ist ein Modell von Anthropic. Anthropic und OpenAI werden in diesem Papier als Fallbeispiele behandelt. Der Prüfer sollte deshalb besonders die Abschnitte 1.3 und 2.B mit einem Modell einer anderen Familie gegenlesen.

---

## 0. Kurzfassung

1. Rechenkapazität (Compute) ist der Engpass der KI-Entwicklung. Sie ist messbar, ausschließbar und in einer sehr engen Lieferkette konzentriert. Das macht sie zu einem guten Ansatzpunkt für Politik [V, Q2].
2. Wenn KI menschliche Arbeit weitgehend ersetzt, schrumpfen die zwei Säulen heutiger Steuersysteme: Arbeitseinkommen und menschlicher Konsum [V, Q11]. Die Frage, wer die Erträge bekommt, ist dann keine Randfrage der Sozialpolitik mehr, sondern eine Frage der Grundordnung.
3. Die bisherigen privaten Selbstbindungen (Windfall Clause, Capped Profit, Treuhand-Strukturen) sind wertvoll, aber verhandelbar. Das zeigt der Umbau von OpenAI 2019 bis 2025 [V, Q4, Q5].
4. Öffentliche Rechenkapazität wird real aufgebaut (EU: 19 AI Factories, 10 Mrd. € bis 2027; USA: NAIRR-Pilot mit über 1.030 Projekten) [V, Q7, Q8]. Sie verteilt Zugang, nicht Erträge.
5. Für die Frage, **wie ein Gemeinschaftstopf verteilt wird**, gibt es echte Erfahrung: Quadratic Funding (Gitcoin), Retroactive Funding (Optimism), Demokratiegutscheine (Seattle). Die Lehre ist ernüchternd und nützlich: Identität, Absprachen, ungleiche Beteiligung und fehlende Wirkungsmessung sind die harten Probleme, nicht die Formel [V/S, Q14–Q19].
6. Die Gründeridee (Router mit Gebühr, Topf, nicht übertragbare Allokationsgutscheine, ohne Krypto) ist als Produkt klein und wirtschaftlich schwierig. Als **Labor für die Verteilungsschicht** ist sie wertvoll, weil genau diese Schicht später auf eine Token-Abgabe in Staatsgröße übertragbar wäre [E].
7. Empfehlung für Zyklus 003: eine offene, reproduzierbare **agentenbasierte Simulation von Allokationsgutschein-Mechanismen** (Ausgabe-Regel × Verteil-Regel × Angriffsmodell), plus eine kurze formale Spezifikation. Abschnitt 5.

---

## 1. Problemstellung: Warum die Verteilung von KI-Erträgen und Compute eine Frage erster Ordnung ist

### 1.1 Eine Analogie, die den Mechanismus trägt: die Kurtaxe

Viele Urlaubsorte erheben eine Kurtaxe. Jede Übernachtung kostet ein paar Euro extra. Das Geld fließt in einen Topf. Aus dem Topf werden Dinge bezahlt, die allen nützen: Wanderwege, Strandpflege, Bibliothek. Drei Fragen entscheiden, ob das funktioniert:

1. **Wo wird erhoben?** An der Stelle, an der man die Nutzung zählen kann (die Übernachtung).
2. **Wer kann ausweichen?** Wenn der Nachbarort keine Kurtaxe hat, schlafen manche Gäste dort.
3. **Wer entscheidet über den Topf?** Gemeinderat, Tourismusverband, die Gäste, die Einheimischen?

Die Compute-Allmende ist dieselbe Struktur in größerem Maßstab. Die "Übernachtung" ist eine Rechenoperation oder ein erzeugtes Token. Der "Nachbarort" ist ein Anbieter oder ein Land ohne Abgabe. Und der "Topf" soll Gemeingüter finanzieren. Diese Analogie wird im ganzen Papier wieder aufgegriffen. Ihre Grenze: Bei KI ist nicht klar, ob der Gast (Nutzer), das Hotel (Modellanbieter) oder der Bauherr (Chiphersteller, Rechenzentrum) die Abgabe am Ende trägt. Das ist offenes Problem OP7.

### 1.2 Compute ist der Engpass und lässt sich regeln

Sastry, Heim, Belfield, Anderljung, Brundage u. a. (2024) argumentieren, dass KI-relevante Rechenkapazität ein besonders wirksamer Eingriffspunkt ist. Wörtlich: Compute sei "detectable, excludable, and quantifiable, and is produced via an extremely concentrated supply chain" [V, Q2]. Sie nennen drei Einsatzzwecke: regulatorische Sichtbarkeit, **Lenkung von Ressourcen zu nützlichen Zwecken** ("allocate resources to promote beneficial outcomes") und Durchsetzung von Beschränkungen [V, Q2]. Zugleich warnen sie: naive Compute-Politik birgt Risiken "in areas like privacy, economic impacts, and centralization of power" [V, Q2].

Für P1 heißt das [E]: Wenn Compute zählbar ist, kann man auch einen Anteil davon zählen, abzweigen oder belasten. Die technische Voraussetzung für eine Compute-Allmende existiert. Die Warnung vor Machtkonzentration gilt aber auch für den Topf selbst. Wer den Topf verwaltet, bekommt Macht.

### 1.3 Die Steuerbasis kann wegbrechen

Korinek und Lockwood (NBER 2026) beschreiben transformative KI als "machines capable of performing virtually all economically valuable work". Diese könne "gradually erode the two main tax bases that underpin modern tax systems: labor income and human consumption" [V, Q11]. In einer ersten Phase sei Konsumbesteuerung das Hauptinstrument. In einer zweiten Phase reiche das nicht mehr; die Besteuerung autonomer KI-Systeme werde zu einem "optimal harvesting problem" [V, Q11]. Die Autoren bewerten ausdrücklich Abgaben auf Roboter, Compute und Token sowie Staatsfonds und Windfall Clauses [V, Q11]. Ihre Detailurteile dazu kennen wir nur aus Sekundärquellen: Compute-Steuern passten eher zur zweiten Phase, Token-Steuern wirkten wie Konsumsteuern [S, Q11b]. Interessenhinweis aus der Quelle: Korinek sitzt im Economic Advisory Council von Anthropic [V, Q11].

Folgerung [E]: Ob ein Teil der KI-Erträge in Gemeingüter fließt, entscheidet sich nicht erst, wenn jemand spenden will. Es entscheidet sich daran, ob Staaten überhaupt noch eine Bemessungsgrundlage haben. Deshalb ist die Frage "erster Ordnung".

### 1.4 Private Selbstbindungen: wertvoll, aber verhandelbar

**Windfall Clause.** O'Keefe, Cihon, Garfinkel, Flynn, Leung und Dafoe (FHI, 2019/2020) schlagen vor, dass KI-Firmen sich vorab verpflichten, "a significant amount of any eventual extremely large profits" zu spenden [V, Q1]. Gemeint sind Gewinne, die nur durch grundlegende, wirtschaftlich transformative Durchbrüche möglich wären [V, Q1]. Das Abstract nennt keine Schwelle in Zahlen [V, Q1]. Die Stärke der Idee: Eine Verpflichtung kostet heute fast nichts, weil der Fall unwahrscheinlich scheint. Die Schwäche: Sie muss genau dann halten, wenn sie am meisten kostet.

**OpenAI: von Capped Profit zur PBC.** 2019 gründete OpenAI eine "capped-profit"-Gesellschaft. "Returns for our first round of investors are capped at 100x their investment" und "Any excess returns go to OpenAI Nonprofit" [V, Q4]. Am 28.10.2025 wurde umgebaut: "The for-profit is now a public benefit corporation, called OpenAI Group PBC"; die Stiftung "holds equity in the for-profit currently valued at approximately $130 billion" und erhält zusätzliche Anteile, wenn eine Bewertungsschwelle erreicht wird [V, Q5]. Die Stiftung plant zunächst "a $25B commitment" für zwei Bereiche: "Health and curing diseases" und "Technical solutions to AI resilience" [V, Q5]. Laut Sekundärquellen hält die Stiftung 26 %, Microsoft rund 27 % [S, Q5b]. Ob die Gewinnobergrenze damit vollständig entfallen ist, steht im gelesenen Text nicht ausdrücklich [A].

Bewertung [E]: Der Fall ist kein Skandal, sondern ein Lehrstück. Eine Gewinnobergrenze, die beim Kapitalbedarf eines Frontier-Labors bindet, wird neu verhandelt. Das Ergebnis ist eine sehr große Stiftung mit realem Vermögen, aber mit einer Verwendung, die die Stiftung selbst festlegt. Die Lehre für P1: Selbstbindungen brauchen **externe Durchsetzer** (hier: die Generalstaatsanwälte von Kalifornien und Delaware, [S, Q5b]) und müssen so gebaut sein, dass Neuverhandlung teurer ist als Einhaltung. Das ist offenes Problem OP6.

**Anthropic: PBC und Long-Term Benefit Trust.** Anthropic ist eine Delaware Public Benefit Corporation mit dem Zweck "the responsible development and maintenance of advanced AI for the long-term benefit of humanity" [V, Q3]. Der Long-Term Benefit Trust ist "an independent body of five financially disinterested members" [V, Q3]. Er hält eine eigene Aktienklasse (Class T), mit der er schrittweise Board-Mitglieder wählt, bis hin zur Mehrheit innerhalb von vier Jahren [V, Q3]. Es gibt "Failsafe"-Klauseln: Große Supermehrheiten von Aktionären können Änderungen auch ohne Zustimmung der Treuhänder beschließen [V, Q3]. Wichtig für P1 [E]: Der Trust regelt **Kontrolle**, nicht **Gewinnverwendung**. Er ist ein Governance-, kein Verteilungsmechanismus.

### 1.5 Öffentliche Rechenkapazität wird gebaut

- **EU AI Factories.** Laut Kommission werden "19 AI Factories and 13 Antennas" aufgebaut, in drei Auswahlrunden (Dez. 2024, März 2025, Okt. 2025) [V, Q7]. Die Investitionen in Supercomputing und AI Factories sollen 2021–2027 "€10 billion" erreichen [V, Q7]. Zugang ist offen für Industrie, Forschung und Behörden, mit Vorrang für Start-ups und KMU [V, Q7]. Für bis zu sieben **AI Gigafactories** mit je über 100.000 KI-Prozessoren sind bis zu 10 Mrd. € öffentliche Mittel vorgesehen; sie sollen "at least €20 billion in private investment" mobilisieren [V, Q7].
- **US NAIRR.** Der Pilot der National Science Foundation hat "1030+ Research projects supported", mit 14 Bundesbehörden und 26 nichtstaatlichen Partnern, darunter AWS, Anthropic, Google, Meta, Microsoft, NVIDIA und OpenAI [V, Q8]. Am 01.09.2026 vergab die NSF den Auftrag für ein NAIRR Operations Center [V, Q8].
- **Public AI Network.** Eine Koalition, die "AI as public infrastructure" fordert, vergleichbar mit Versorgern oder Bibliotheken; unterstützt u. a. von Metagov, Mozilla, Rockefeller Foundation und Internet Archive [V, Q9]. Sie betreibt eine "Public AI Inference Utility" (Gateway und Chat-App auf GitHub) [V, Q9]. Betreiber, Preise und Umfang sind auf der Seite nicht beschrieben [V, Q9].

Bewertung [E]: Öffentliche Compute-Programme verteilen **Zugang zu Rechenzeit**, meist an Forschung. Sie lenken keine **Erträge** aus der privaten KI-Wirtschaft in Gemeingüter. Sie sind die Angebotsseite einer Allmende, nicht ihre Finanzierung. Interessant ist das NAIRR-Modell, weil Firmen dort Rechenkapazität einbringen. Das ist eine Form von Compute-Spende (Familie F), deren Umfang und Bedingungen wir nicht geprüft haben [A].

### 1.6 Bürgerkapital und Dividenden

- **"Moore's Law for Everything" (Altman, 16.03.2021).** Vorschlag eines "American Equity Fund": 2,5 % des Marktwerts großer Firmen pro Jahr, in Aktien gezahlt, und 2,5 % des Werts privaten Bodens [V, Q6]. "All citizens over 18 would get an annual distribution, in dollars and company shares" [V, Q6]. Nach den Annahmen des Autors ergäbe das in zehn Jahren "about $13,500 every year" pro Erwachsenem [V, Q6]. Ausschüttungen sollen nicht beleihbar oder verkäuflich sein [V, Q6].
- **Alaska Permanent Fund Dividend.** Das reale Beispiel einer Rohstoff-Dividende. "The 2026 PFD amount is $1,200, which includes a $200 energy relief payment" [V, Q20].

Bewertung [E]: Dividenden lösen das Problem "wer bekommt etwas", aber nicht das Problem "wer finanziert Gemeingüter". Eine Bürgerdividende wird privat ausgegeben. Gemeingüter wie offene Modelle, Evaluationsdatensätze, Bildungsinfrastruktur oder Deliberationswerkzeuge werden dadurch nicht automatisch finanziert, weil jede Person einzeln zu wenig davon hat (klassisches Trittbrettfahrerproblem). Genau hier liegt die Lücke, auf die die Gründeridee zielt: **Bürger-Allokationsgutscheine statt Bürger-Dividende**.

### 1.7 Allmende-Theorie: was Ostrom beiträgt

Elinor Ostrom hat gezeigt, dass gemeinsam genutzte Ressourcen weder zwingend verstaatlicht noch privatisiert werden müssen. Gemeinschaften können sie dauerhaft selbst verwalten, wenn bestimmte Bedingungen erfüllt sind [S, Q13]. Zu den bekannten Gestaltungsprinzipien gehören klare Grenzen (wer gehört dazu), Regeln, die zu den lokalen Bedingungen passen, Mitsprache der Betroffenen bei Regeländerungen, Überwachung durch Rechenschaftspflichtige, abgestufte Sanktionen, günstige Konfliktlösung, Anerkennung des Selbstorganisationsrechts und verschachtelte (polyzentrische) Ebenen [S/A, Q13; Primärtext in diesem Zyklus nicht abrufbar]. Ostrom warnte zudem vor Patentrezepten ("panaceas") [A].

Übertragung [E]: Compute ist eine **rivale** Ressource (eine GPU-Stunde kann nur einmal genutzt werden). Die Ergebnisse (offene Modelle, Wissen) sind **nicht rival**. Eine Compute-Allmende ist deshalb zweischichtig: Eine knappe Ressource wird verteilt, um nicht-knappe Güter herzustellen. Ostroms Prinzipien sind für die erste Schicht gemacht. Für die zweite gilt eher die Theorie öffentlicher Güter. Wie sich beide verbinden, ist offenes Problem OP10.

---

## 2. Taxonomie der Mechanismen

Die Mechanismen lassen sich in zwei Schichten ordnen. Schicht 1 sagt, **woher das Geld oder die Rechenzeit kommt** (Kurtaxe erheben). Schicht 2 sagt, **wie der Topf verteilt wird** (wer entscheidet über die Wanderwege). Die meisten Debatten vermischen beide Schichten. Die Gründeridee hat eine Schicht-1-Komponente (Router-Gebühr) und eine Schicht-2-Komponente (Gutscheine).

### Übersicht

| Familie | Schicht | Reale Beispiele | Beleglage zur Wirkung | Wer muss zustimmen |
|---|---|---|---|---|
| A Gewinn-Vorabverpflichtung | 1 | Windfall Clause (Vorschlag), OpenAI Capped Profit 2019 | Keine Auszahlung je erfolgt; Struktur 2025 umgebaut | Firma, Investoren, Durchsetzer |
| B Stiftungs-/Verantwortungseigentum | 1 (+Governance) | OpenAI Foundation, Anthropic LTBT, Ecosia, Patagonia | Ecosia/Patagonia zahlen real; Frontier-Labore: zu früh | Gründer, Investoren, Gericht/Aufsicht |
| C Öffentliches Eigentum an Compute | 1 (in natura) | EU AI Factories, NAIRR, Public AI Utility | Zugang wächst; Wirkung auf Gemeingüter nicht gemessen | Parlamente, Haushalte |
| D Abgaben auf Compute/Token | 1 | Vorschläge (Token-Tax-Papier 2026, Korinek/Lockwood) | Keine Umsetzung bekannt [A] | Gesetzgeber, international koordiniert |
| E Staatsfonds/Bürgerkapital | 1 → Dividende | Alaska PFD, American Equity Fund (Vorschlag) | Alaska: jahrzehntelang stabil [A]; KI-Variante: keine | Gesetzgeber, ggf. Verfassung |
| F Compute-Spenden | 1 (in natura) | NAIRR-Industriepartner | Nicht geprüft [A] | Einzelne Firmen |
| G Genossenschaften/Daten-Allmenden | 1 + 2 | Einzelfälle [A] | Dünn [A] | Mitglieder |
| H Verteilung: Dividende vs. Allokationsgutschein | 2 | Seattle Demokratiegutscheine, Gitcoin QF, Optimism Retro Funding | Teilweise gut dokumentiert, gemischt | Träger des Topfs, Teilnehmende |

### A. Gewinn-Vorabverpflichtung

**Wie es funktioniert.** Eine Firma verpflichtet sich heute, ab einer sehr hohen Gewinnschwelle einen wachsenden Anteil abzugeben (Windfall Clause) oder Investorenrenditen zu deckeln und den Rest an eine gemeinnützige Einheit zu geben (Capped Profit).

**Reale Fälle.** Windfall Clause: nur Vorschlag [V, Q1]. Capped Profit: OpenAI 2019 mit 100-fach-Deckel [V, Q4], 2025 in eine PBC mit großem Stiftungsanteil umgebaut [V, Q5].

**Wirkung.** Keine messbare Auszahlung aus einer Windfall-Klausel bekannt [A]. Der OpenAI-Fall zeigt eine indirekte Wirkung: Die frühere Struktur hat die Verhandlungsposition der Stiftung beim Umbau mitbestimmt, sodass sie heute ein Vermögen von rund 130 Mrd. $ hält [V, Q5; Kausalität: E].

**Fehlermodi.** (1) Neuverhandlung genau dann, wenn die Klausel teuer wird. (2) Definitionsspiele: Was ist "Gewinn"? Konzerne können Gewinne verlagern [A]. (3) Freiwilligkeit: Nur gutwillige Firmen machen mit, der Wettbewerbsnachteil trifft genau sie [E].

**Wer muss zustimmen.** Gründer, Investoren, Vorstand; für Glaubwürdigkeit ein externer Durchsetzer (Gericht, Staatsanwaltschaft, Vertragspartner mit Klagerecht).

### B. Stiftungseigentum und Verantwortungseigentum

**Wie es funktioniert.** Stimmrechte und Gewinnrechte werden getrennt. Die Kontrolle liegt bei Menschen oder einer Treuhand, die an den Zweck gebunden sind. Gewinne können nicht privat entnommen werden oder fließen an eine Zweckeinheit.

**Reale Fälle.**
- *Ecosia* (2018): "Shares can't be sold at a profit or owned by people outside of the company" und "No profits can be taken out of the company" [V, Q21]. Ecosia nennt für 2024 rund 18,4 Mio. gepflanzte Bäume und 100 % der Gewinne für Klimaschutz [S, Q21b]. Wie viel Anteil die Purpose Foundation hält, ist in den Quellen widersprüchlich (Mehrheit vs. 1 %) [S, Q21b].
- *Patagonia* (2022): Der Patagonia Purpose Trust hält 2 % des Kapitals und alle Stimmrechte; das Holdfast Collective hält 98 % ohne Stimmrecht; erwartete Ausschüttung rund 100 Mio. $ pro Jahr, ausdrücklich als Projektion [S, Q22]. Kritiker merken an, dass die Gründerfamilie über den Trust starke Kontrolle behält [S, Q22].
- *OpenAI Foundation* und *Anthropic LTBT*: siehe 1.4.

**Wirkung.** Für Ecosia und Patagonia fließen nach eigenen Angaben reale Mittel in Zwecke [S]. Unabhängige Wirkungsbewertungen haben wir nicht geprüft [A].

**Fehlermodi.** (1) Zweckdrift: Wer den Zweck auslegt, verwaltet faktisch den Topf ohne Mitsprache der Begünstigten [E]. (2) Kapitalbedarf: Verantwortungseigentum passt zu Firmen, die nicht dauernd Milliarden an neuem Eigenkapital brauchen. Frontier-KI braucht genau das [E]. (3) Ausstiegsklauseln mit Supermehrheiten (LTBT-Failsafe) [V, Q3].

**Wer muss zustimmen.** Gründer und Investoren beim Aufsetzen; danach die Zweckhüter. Rechtlich je nach Land unterschiedlich gut abgesichert. In Deutschland wird eine eigene Rechtsform für Verantwortungseigentum seit Jahren diskutiert; den aktuellen Stand haben wir nicht geprüft [A].

### C. Öffentliches Eigentum an Compute

**Wie es funktioniert.** Der Staat baut oder mietet Rechenkapazität und vergibt Zugang nach Antrag, Wettbewerb oder Priorität.

**Reale Fälle.** EU AI Factories und Gigafactories [V, Q7]; NAIRR [V, Q8]; Public AI Inference Utility [V, Q9].

**Wirkung.** Inputs sind gut dokumentiert (Euro, Projekte, Partner). Outputs im Sinne von Gemeingütern (offene Modelle, Datensätze, gesellschaftliche Lernfähigkeit) haben wir nicht gemessen gefunden [E/A].

**Fehlermodi.** (1) Staatliche Compute-Mengen sind klein im Vergleich zu privaten Frontier-Clustern [A]. (2) Vergabe nach Antrag bevorzugt etablierte Institutionen [A]. (3) Hardware veraltet schnell; Abschreibung in wenigen Jahren [A]. (4) Sastrys Warnung vor Machtkonzentration gilt auch für staatliche Rechenkapazität [V, Q2].

**Wer muss zustimmen.** Parlamente und Haushaltsgesetzgeber; in der EU zusätzlich Mitgliedstaaten im EuroHPC-Verbund [V, Q7].

### D. Abgaben auf Compute oder Token

**Wie es funktioniert.** Eine Abgabe pro Rechenoperation, pro Chip, pro Rechenzentrums-Megawatt oder pro erzeugtem Token. Irwin, Wu und Barez (2026) definieren Token-Steuern als "usage-based surcharges on model inference applied at the point of sale", durchsetzbar "through existing compute governance infrastructure", mit gestuftem Prüfverfahren (Black-Box-Verifikation, normbasierte Sätze, White-Box-Audits) [V, Q12]. Sie betonen, dass Token-Steuern Wert dort erfassen, wo KI genutzt wird, nicht wo Modelle gehostet werden [V, Q12].

**Reale Fälle.** Keine Umsetzung bekannt [A].

**Wirkung.** Nur theoretisch. Korinek und Lockwood bewerten diese Instrumente im Rahmen einer optimalen Steuertheorie [V, Q11]; nach Sekundärquellen warnt Korinek, Steuern auf Hardware könnten den Rechenzentrumsbau bremsen, vergleichbar mit einer Stahlsteuer in der Industrialisierung [S, Q11b].

**Fehlermodi.** (1) Ausweichen in Länder ohne Abgabe (der "Nachbarort" der Kurtaxe). (2) Token sind keine stabile Einheit: Verschiedene Modelle zerlegen Text verschieden, und der Wert eines Tokens schwankt stark [A]. (3) Wer trägt die Last? Bei einer Konsumsteuer meist der Endnutzer [S, Q11b]; das kann regressiv wirken [E].

**Wer muss zustimmen.** Gesetzgeber; für Wirksamkeit mehrere große Jurisdiktionen gleichzeitig [E].

### E. Staatsfonds und Bürgerkapital

**Wie es funktioniert.** Ein Fonds sammelt Anteile oder Erträge und schüttet an alle Bürger aus (Dividende) oder hält Kapital für künftige Generationen.

**Reale Fälle.** Alaska PFD (2026: 1.200 $) [V, Q20]. American Equity Fund als Vorschlag [V, Q6].

**Wirkung.** Für Alaska gibt es eine umfangreiche Forschungsliteratur zu Arbeitsmarkt- und Armutseffekten, die in diesem Zyklus nicht gelesen wurde [A].

**Fehlermodi.** (1) Politischer Zugriff: Die Höhe der Ausschüttung wird zum Spielball der Haushaltspolitik [A]. (2) Dividenden finanzieren keine Gemeingüter (siehe 1.6) [E]. (3) Bei einer Firmenabgabe in Aktien entsteht ein riesiger Staatsaktionär; Altman schlägt deshalb Verfassungsgrenzen vor [V, Q6].

**Wer muss zustimmen.** Gesetzgeber, möglicherweise Verfassungsgeber.

### F. Compute-Spenden

**Wie es funktioniert.** Firmen stellen freie oder vergünstigte Rechenzeit für ausgewählte Zwecke bereit, oft über ein öffentliches Programm.

**Reale Fälle.** NAIRR-Partner, darunter mehrere Frontier-Labore [V, Q8; Art und Umfang der Beiträge: A].

**Fehlermodi.** (1) Spenden folgen Marketinglogik und Überkapazitäten [A]. (2) Keine Verlässlichkeit über Jahre [A]. (3) Bindung an Plattformen des Spenders (Lock-in) [A].

**Wer muss zustimmen.** Einzelne Firmen. Deshalb leicht zu starten, aber schwer zu skalieren [E].

### G. Genossenschaften und Daten-/Compute-Allmenden

**Wie es funktioniert.** Nutzer oder Organisationen besitzen gemeinsam Daten oder Rechenkapazität, entscheiden demokratisch und teilen Überschüsse.

**Reale Fälle und Wirkung.** In diesem Zyklus nicht recherchiert. Es gibt Einzelfälle (z. B. Gesundheitsdaten-Genossenschaften), aber nach unserem Kenntnisstand keine Compute-Genossenschaft in relevanter Größe [A]. **Lücke für den Prüfer:** Diese Familie ist die am schlechtesten belegte in diesem Papier.

**Fehlermodi.** Kapitalbedarf und Größennachteil gegenüber Hyperscalern [A]; Beteiligungsmüdigkeit [A].

### H. Verteilschicht: Dividende vs. Allokationsgutschein

Hier liegt der Kern der Gründeridee. Statt jedem Menschen Geld auszuzahlen, bekommt jeder ein nicht übertragbares Budget, das er nur auf Gemeingut-Projekte verteilen kann.

**H1. Demokratiegutscheine (Seattle).** In Seattle erhalten Einwohner Gutscheine, die sie nur an Wahlkampfkandidaten geben können; finanziert über eine Grundsteuer-Umlage [S/A, Q19]. Die Beteiligung lag 2023 bei 30.649 Personen bzw. 4,72 % [S, Q19]. Höhere Einkommen beteiligen sich häufiger (über 5 % bei Einkommen über 75.000 $ vs. etwa 2 % unter 30.000 $) [S, Q19]. Ob der Spenderkreis dadurch vielfältiger wurde, ist **umstritten**: Ein von der Stadt veröffentlichter Bericht sieht eine Bewegung "in a more egalitarian direction", eine Panelstudie mit denselben Personen vor und nach Einführung bestreitet dies [S, Q19]. Für P1 ist Seattle das nächste reale Analogon zu nicht übertragbaren Bürger-Allokationsgutscheinen ohne Krypto [E].

**H2. Quadratic Funding (Gitcoin).** Buterin, Hitzig und Weyl (2018) schlagen vor, dass ein Projekt eine Förderung erhält, die vom Quadrat der Summe der Wurzeln der Einzelbeiträge abhängt. Unter einem Standardmodell liefere das "first best public goods provision" [V, Q14]. Varianten könnten "limit the cost, help protect against collusion and aid coordination" [V, Q14]. Die Praxis zeigt, warum das Standardmodell nicht reicht: Der Mechanismus belohnt viele kleine Beiträge, also lohnt es, viele Scheinidentitäten anzulegen (Sybil-Angriff) oder sich abzusprechen. Gitcoin kombinierte deshalb in GG22/GG23 "Connection-Oriented Cluster Matching" (COCM) mit einem Identitätsprüfungsmodell (Passport); das Modell markierte aber teils neue Nutzer mit wenig Vorgeschichte fälschlich [S, Q17]. Für GG24 (2025) sind laut Planungsbericht QF, Retro Funding und Token-Staking vorgesehen, also ein Mix [S, Q17].

**H3. Retroactive Funding (Optimism).** Statt Projekte vorab zu fördern, wird nachträglich belohnt, was nachweislich genützt hat. Die Bilanz nach zwei Jahren (Rundensammlung durch einen OSO-Autor, 05.11.2024) [V, Q15]:
- "In both 2023 and 2024, we struggled at measuring the success of Retro Funding itself."
- "we don't (yet) have the data to show that retroactive funding produces superior outcomes."
- "Humans are good at relative comparisons (what's more valuable)", aber "bad at outright comparisons (how much more valuable)".
- Reine Metriken erfassten Qualität und Nuancen nicht; empfohlen wird ein Hybrid: Metriken schlagen Verteilungen vor, Fachleute justieren.
- Runde 3: "Voters felt overwhelmed". Laut Sekundärquelle bewerteten 146 Badgeholder 644 Projekte [S, Q16].
- Verteilungen schwankten zwischen steilem Potenzgesetz (Runde 4) und sehr flach (Runde 5) [V, Q15].

Yu, Bennett, Gao und Joseph (2025) liefern eine "proof-based formal analysis for vulnerabilities" der in Optimism verwendeten Quadratic-, Mittelwert- und Median-Abstimmungen und prüfen sie per Simulation [V, Q18]. Das ist methodisch genau die Art Arbeit, die das Lab in Zyklus 003 leisten könnte.

**H4. Bürgerhaushalte (Participatory Budgeting).** Weit verbreitet, umfangreich erforscht, in diesem Zyklus nicht gelesen [A]. Muss in Zyklus 003 nachgeholt werden, weil die Literatur zu Beteiligungsverzerrung dort am reichsten ist.

**Zusammengefasste Lehren für die Verteilschicht [E, gestützt auf Q14–Q19]:**
1. **Identität ist das Fundament.** Jeder Mechanismus, der "pro Person" gewichtet, ist nur so gut wie seine Sybil-Abwehr. Seattle löst das über das Melderegister, Gitcoin über Krypto-Identitätsnachweise und Verhaltensmodelle. Ohne Krypto und ohne Profiling (Verfassung, Grundsatz 6) bleibt nur ein staatliches oder institutionelles Register oder eine bewusst kleine, vertrauensbasierte Gemeinschaft.
2. **Absprachen bleiben möglich**, auch wenn Gutscheine nicht übertragbar sind. Man kann Stimmen nicht verkaufen, aber man kann Menschen bezahlen, sie auf eine bestimmte Weise zu verwenden.
3. **Beteiligung ist ungleich.** Wer ohnehin gut organisiert ist, nutzt Gutscheine eher.
4. **Wirkung wird kaum gemessen.** Selbst das bestfinanzierte Experiment (Optimism) konnte nach zwei Jahren nicht zeigen, dass es bessere Ergebnisse liefert.
5. **Relative Urteile sind verlässlicher als absolute.** Mechanismen sollten paarweise Vergleiche oder Rangfolgen abfragen.

---

## 3. Wo die Gründeridee steht

### 3.1 Die Idee in einem Satz

Ein Marktplatz oder Router leitet KI-Anfragen an Modelle weiter. Auf jede Anfrage fällt eine kleine Gebühr an. Die Gebühren fließen in einen Gemeinschaftstopf. Teilnehmende erhalten nicht übertragbare Allokationsgutscheine und verteilen damit den Topf auf Gemeingut-Projekte. Keine Kryptowährung.

In der Sprache der Taxonomie: Schicht 1 ist eine **freiwillige, private Token-Abgabe** (Familie D im Kleinen, Geschäftsmodell wie Familie B). Schicht 2 ist ein **Allokationsgutschein** (Familie H).

### 3.2 Nächste Verwandte und was sie lehren

| Verwandter | Ähnlichkeit | Lehre für die Gründeridee |
|---|---|---|
| **Ecosia** | Nutzer wählen einen Dienst, dessen Überschüsse in einen Zweck fließen | Funktioniert, wenn das Produkt **fast gleich gut und gleich teuer** ist wie die Alternative. Der Zweck ist dann ein kostenloser Zusatznutzen. Ecosia verlangt keinen Aufpreis vom Nutzer [V/S, Q21, Q21b; Schluss E]. |
| **Brave/BAT** | Nutzung erzeugt Mittel, die an Dritte weitergeleitet werden | Ungeklärte Empfänger sind ein Dauerproblem: Nicht abgeholte Beiträge wurden lange einbehalten und in einen Pool zurückgeführt; das erzeugte öffentliche Kritik, weil Geld "im Namen" von Urhebern gesammelt wurde, die nichts davon wussten [S, Q23]. Ohne Krypto entfällt ein Teil der Reibung, nicht aber das Zustimmungsproblem. |
| **Gitcoin** | Viele kleine Signale lenken einen Topf | Wer Gutscheine pro Person verteilt, braucht Sybil-Abwehr; Erkennungsmodelle benachteiligen Neue [S, Q17]. |
| **Optimism** | Ein Gremium verteilt einen Topf auf Gemeingüter | Überforderung bei vielen Projekten, Wirkung nicht messbar, Hybrid aus Metriken und Fachurteil nötig [V, Q15]. |
| **Seattle** | Nicht übertragbare Bürgergutscheine, staatlich finanziert, ohne Krypto | Beteiligung gering (4,7 %) und sozial verzerrt [S, Q19]. |

### 3.3 Ehrliche Bewertung im Kleinen [E]

1. **Die Gebühr ist ein Preisnachteil.** Router-Margen sind dünn [A]. Ein Router, der z. B. 3–5 % aufschlägt, konkurriert mit Routern ohne Aufschlag. Anders als bei Ecosia zahlt hier der Nutzer direkt. Erwartbar ist eine Selbstauswahl: Nur Überzeugte machen mit, der Topf bleibt klein. Gegenmittel: Die Gebühr aus der Marge des Betreibers statt aus dem Preis des Nutzers nehmen (Ecosia-Modell), was aber Skalenvorteile voraussetzt.
2. **Gutscheine nach Ausgaben sind plutokratisch.** Wenn Gutscheine proportional zur gezahlten Gebühr ausgegeben werden, entscheiden große Kunden über den Topf. Wenn sie pro Person ausgegeben werden, braucht man eine verlässliche Identität. Das ist das zentrale Dilemma der Idee (OP1, OP2).
3. **Kleine Töpfe, hohe Fixkosten.** Projektauswahl, Prüfung und Berichtspflichten kosten unabhängig von der Topfgröße. Bei einem kleinen Topf fressen sie einen großen Anteil [A].
4. **Was trotzdem stark ist.** Der Router erzeugt echte, zählbare Nutzungsdaten und echte Verteilentscheidungen, ohne Blockchain. Er ist damit ein **Reallabor für Schicht 2**. Gitcoin und Optimism lernen in einer Krypto-Umgebung mit eigenen Verzerrungen (Spekulation, Token-Anreize). Ein Krypto-freies Labor mit Gutscheinen wäre eine seltene Vergleichsbedingung.

### 3.4 Ehrliche Bewertung als Vorlage im Großen [E]

Die Gründeridee lässt sich auf eine staatliche Struktur abbilden:
- Router-Gebühr → **Token-Abgabe** am Verkaufspunkt [V, Q12, für das Konzept].
- Topf → **öffentlicher Gemeingut-Fonds**, eventuell kombiniert mit öffentlicher Rechenkapazität (Familie C) als Sachleistung.
- Gutscheine → **Bürger-Allokationsgutscheine** nach Seattle-Muster, mit Melderegister als Identität.

Der Router selbst ist in diesem Bild nicht skalierbar und auch nicht nötig. **Skalierbar ist die Verteilschicht.** Wer heute zeigt, wie man nicht übertragbare Gutscheine gerecht, absprachefest und wirkungsorientiert gestaltet, liefert einen Baustein, den ein Staat mit Token-Abgabe übernehmen könnte. Das ist das stärkste Argument für die Idee, und es verschiebt den Schwerpunkt: weg vom Marktplatz, hin zum Mechanismus.

Schwächen der Vorlage: (1) Staatliche Gutscheine für "Gemeingüter" berühren Haushaltsrecht und demokratische Zuständigkeit; das Lab nimmt dazu keine politische Position ein (Grundsatz 7), kann aber Zielkonflikte zeigen. (2) Die Beteiligungsdaten aus Seattle deuten an, dass ein Gutscheinsystem ohne Gegenmaßnahmen die Präferenzen der ohnehin Aktiven verstärkt [S, Q19].

---

## 4. Offene Probleme

Auswahlkriterium: Das Problem ist präzise formulierbar, wichtig für P1, und KI-Agententeams können durch Synthese, Mechanismus-Design, Simulation oder formale Analyse echten Fortschritt erzielen. Reihenfolge nach Einschätzung des Erstellers [E].

### OP1. Gleiche Gutscheine ohne Krypto und ohne Profiling: das Identitätsproblem
**Frage.** Wie gibt man jeder berechtigten Person genau ein Gutscheinbudget, ohne Blockchain-Identität, ohne Verhaltensprofile (Verfassung Grundsatz 6) und ohne Neue auszuschließen?
**Warum wichtig.** Jeder personenbezogene Mechanismus (QF, Gutscheine) bricht ohne Sybil-Abwehr zusammen; heutige Erkennungsmodelle benachteiligen Neue [S, Q17].
**Lösung sähe so aus.** Ein Vergleich von Identitätsankern (Melderegister, eID, institutionelle Mitgliedschaft, Bürgschaft durch bestehende Mitglieder) entlang der Achsen Sybil-Kosten, Ausschlussquote, Datenschutz, mit einer Simulation, wie viel Verzerrung jeder Anker bei gegebener Angreiferzahl zulässt.

### OP2. Ausgabe-Regel: Gutscheine pro Person oder pro gezahlter Gebühr?
**Frage.** Welche Mischung aus personen- und ausgabengewichteter Gutscheinvergabe minimiert gleichzeitig Plutokratie und Sybil-Anreize?
**Warum wichtig.** Das ist das Kerndilemma der Gründeridee (3.3) und jeder Token-Abgabe mit Bürgergutscheinen.
**Lösung sähe so aus.** Eine parametrisierte Familie von Ausgabe-Regeln (z. B. Gutscheine = a + b·f(Gebühr), mit konkavem f) mit formal bewiesenen Grenzen (wie viel Einfluss kann ein Großkunde maximal kaufen; wie viel bringt eine Scheinidentität) und Simulationsergebnissen über realistische Nutzerverteilungen.

### OP3. Absprachefestigkeit nicht übertragbarer Gutscheine
**Frage.** Wie verhindert man, dass Gutscheine faktisch gekauft werden (Bezahlung für eine bestimmte Verwendung), wenn man keine kryptographischen Quittungsfreiheits-Verfahren einsetzt?
**Warum wichtig.** Nicht-Übertragbarkeit verhindert den offenen Markt, nicht das Hinterzimmer. QF ist besonders anfällig für Absprachen [V, Q14].
**Lösung sähe so aus.** Ein Angriffskatalog (Bestechung, Projektkartelle, Selbstförderung) mit Kosten-Nutzen-Analyse pro Angriff unter verschiedenen Verteilregeln, plus Gegenmaßnahmen ohne Krypto (z. B. geheime Abgabe mit späterer Änderungsmöglichkeit, Obergrenzen pro Projekt, Cluster-Abwertung wie COCM).

### OP4. Beteiligungsverzerrung korrigieren
**Frage.** Wie gestaltet man Voreinstellungen, Delegation oder Losverfahren so, dass die Verteilung des Topfs nicht nur die Präferenzen der ohnehin Aktiven abbildet?
**Warum wichtig.** Seattle: 4,7 % Beteiligung, Einkommensgefälle [S, Q19].
**Lösung sähe so aus.** Ein Vergleich von Korrekturen (Standard-Verteilung für Nichtnutzer, widerrufliche Delegation, geloste Bürgerjury für ungenutzte Gutscheine) in einer Simulation mit heterogener Beteiligungsneigung, gemessen an der Abweichung zwischen Topfverteilung und Präferenzen der Gesamtbevölkerung.

### OP5. Wirkung von Gemeingut-Förderung messen
**Frage.** Welches Messverfahren erlaubt es, nach jeder Verteilrunde zu sagen, ob der Mechanismus besser verteilt hat als eine einfache Alternative (z. B. Gleichverteilung oder Fachjury)?
**Warum wichtig.** Optimism konnte das nach zwei Jahren nicht [V, Q15]. Ohne Messung kann sich kein Mechanismus verbessern, und das Lab verletzt seine eigene Zielfunktion.
**Lösung sähe so aus.** Ein Bewertungsprotokoll mit Kontrollbedingung (Teil des Topfs zufällig oder per Jury verteilt), vorab festgelegten Erfolgsmaßen und einer Power-Analyse, wie viele Runden nötig sind, um einen Unterschied zu sehen.

### OP6. Glaubwürdige Selbstbindung
**Frage.** Wie gestaltet man eine Gewinn- oder Gebührenzusage so, dass Neuverhandlung teurer ist als Einhaltung, auch bei großem Kapitalbedarf?
**Warum wichtig.** Der OpenAI-Fall 2019–2025 zeigt, dass Strukturen umgebaut werden, wenn sie binden [V, Q4, Q5]. Das LTBT hat Failsafe-Klauseln [V, Q3].
**Lösung sähe so aus.** Eine vergleichende Rechtsanalyse (Delaware PBC, deutsche Stiftung und gGmbH, Verantwortungseigentum, italienische Società Benefit) plus ein spieltheoretisches Modell der Neuverhandlung, das zeigt, welche Durchsetzer (Klagerechte Dritter, Aufsicht, Treuhänder) die Einhaltung stabil machen.

### OP7. Wer trägt die Abgabe wirklich?
**Frage.** Wie verteilt sich eine Router-Gebühr oder Token-Abgabe zwischen Endnutzern, Anwendungen, Modellanbietern und Compute-Anbietern, und wie viel weicht in abgabefreie Kanäle aus?
**Warum wichtig.** Ohne Antwort ist weder die Topfgröße noch die Verteilungswirkung bekannt. Korinek warnt vor Investitionsbremsen bei Hardwaresteuern [S, Q11b].
**Lösung sähe so aus.** Ein Marktmodell mit mehreren Anbieterstufen und Wechselkosten, kalibriert an öffentlichen Preisdaten, das Überwälzung und Ausweichen für verschiedene Erhebungspunkte (Chip, Rechenzentrum, Inferenz, Endkunde) vergleicht.

### OP8. Die Bemessungsgrundlage: Was zählt als eine Einheit KI?
**Frage.** Welche Einheit (Token, FLOP, Energie, Umsatz) ist fair, schwer zu manipulieren und über Modelle vergleichbar?
**Warum wichtig.** Token werden je nach Modell anders gezählt [A]; FLOP sind beim Training gut, bei Inferenz schlechter messbar [A]. Sastry et al. betonen die Quantifizierbarkeit von Compute [V, Q2], doch der Schritt zur Abgabeneinheit ist offen.
**Lösung sähe so aus.** Eine Kriterienmatrix mit Manipulationsszenarien je Einheit und eine Empfehlung mit Fehlergrenzen. Anschluss an das gestufte Auditverfahren von Irwin et al. [V, Q12].

### OP9. Geld oder Rechenzeit?
**Frage.** Wann ist es besser, den Topf in Rechenzeit (Sachleistung, wie NAIRR) statt in Geld zu verteilen, und wie verteilt man knappe Rechenzeit fair zwischen Projekten?
**Warum wichtig.** Öffentliche Programme verteilen bereits Rechenzeit [V, Q7, Q8]; ein Gemeingut-Topf könnte sie verstärken oder doppeln.
**Lösung sähe so aus.** Ein Marktdesign für Compute-Zuteilung (z. B. Gutscheine, die in Rechenzeit bei mehreren Anbietern eingelöst werden), mit Vergleich zu Geldzuteilung hinsichtlich Effizienz, Lock-in und Missbrauch.

### OP10. Ostrom für eine zweischichtige Allmende
**Frage.** Wie lassen sich Ostroms Gestaltungsprinzipien auf eine Allmende übertragen, in der eine rivale Ressource (Compute) nicht-rivale Güter (Modelle, Wissen) erzeugt und deren Mitglieder weltweit verteilt sind?
**Warum wichtig.** Klare Grenzen und lokale Regeln sind bei globalen digitalen Gütern schwer zu ziehen [S/A, Q13].
**Lösung sähe so aus.** Eine Prinzip-für-Prinzip-Übertragung mit Gegenbeispielen aus Open-Source-Stiftungen und eine Governance-Spezifikation für den Topf, die gegen Vereinnahmung (Capture) robust ist.

### OP11. Paarweise Vergleiche als Verteilregel
**Frage.** Wie wandelt man paarweise Urteile vieler Teilnehmender ("A ist wertvoller als B") in eine Budgetverteilung um, robust gegen strategisches Verhalten und mit begrenztem Aufwand pro Person?
**Warum wichtig.** "Humans are good at relative comparisons ... bad at outright comparisons" [V, Q15]; Überlastung bei vielen Projekten [V, Q15].
**Lösung sähe so aus.** Ein Verfahren (z. B. Bradley-Terry-Schätzung mit adaptiver Paarauswahl), mit formalen Eigenschaften (Monotonie, Manipulationsresistenz) und Simulation der Anzahl nötiger Vergleiche pro Person.

### OP12. Kaltstart: Warum sollte jemand den teureren Router wählen?
**Frage.** Unter welchen Bedingungen erreicht ein freiwilliges Abgabesystem eine Größe, bei der der Topf seine Fixkosten deutlich übersteigt?
**Warum wichtig.** Entscheidet, ob der kleine Maßstab überhaupt Daten liefert (3.3).
**Lösung sähe so aus.** Ein Adoptionsmodell mit Preisaufschlag, Zahlungsbereitschaft für Zweck (Literatur zu Ecosia und fairen Produkten, noch zu recherchieren [A]) und institutionellen Ankerkunden.

---

## 5. Empfehlung für Zyklus 003

### Empfehlung: OP2 + OP3 (mit OP1 als Annahme) in einem Artefakt

**Artefakt: "Allokationsgutschein-Simulator" (Arbeitstitel), eine offene, reproduzierbare agentenbasierte Simulation mit formaler Kurzspezifikation.**

Begründung [E]:
- **Wichtigkeit.** OP2 und OP3 entscheiden, ob die Verteilschicht im Kleinen (Router) und im Großen (Token-Abgabe mit Bürgergutscheinen) funktioniert. Sie sind der übertragbare Kern der Gründeridee (3.4).
- **Lösbarkeit durch Agententeams.** Simulation und formale Analyse sind genau die Methoden, mit denen Yu et al. (2025) Optimism-Mechanismen geprüft haben [V, Q18]. Es gibt also einen methodischen Vorläufer, an den man anschließen und gegen den man sich messen kann. Grundsatz 1 der Verfassung: auf Bestehendem aufbauen.
- **Vernachlässigung.** Bestehende Analysen kommen fast alle aus Krypto-Kontexten. Krypto-freie, identitätsbasierte Gutscheine (Seattle-Typ) mit Gebührenfinanzierung sind nach unserer Recherche kaum formal untersucht [A; Lückencheck nach LOOP v0.2 steht aus: Gitcoin Research, Metagov, Optimism/OSO und die PB-Forschung müssen vor der Bewertung geprüft werden].
- **Externes Signal.** Ein lauffähiges Modell kann von Fachleuten (z. B. Mechanism-Design-Forschung, Metagov, OSO) begutachtet, zitiert oder benutzt werden. Erstkontakt nur als Entwurf (L1).

**Inhalt des Artefakts (Vorschlag):**
1. *Formale Spezifikation (2–4 Seiten).* Teilnehmende, Projekte, Topf; Ausgabe-Regeln (pro Person, pro Gebühr, Mischungen); Verteilregeln (proportional, quadratisch, COCM-artig, paarweise/Bradley-Terry); Angreifermodelle (Scheinidentitäten mit Kosten c, Bestechung mit Preis p, Projektkartelle, Großkunde).
2. *Simulation (MIT-Lizenz).* Python, deterministisch mit festen Zufallssaaten, ein Befehl reproduziert alle Abbildungen.
3. *Kennzahlen.* (a) Plutokratie-Index: maximaler Topfanteil, den ein Akteur mit x % der Gebühren steuern kann. (b) Sybil-Rendite: zusätzlicher Topfanteil pro Scheinidentität. (c) Bestechungskosten: Preis, um ein Projekt um y % anzuheben. (d) Repräsentativitätsabstand: Abweichung der Topfverteilung von den wahren Präferenzen aller Teilnehmenden, inklusive Nichtbeteiligter (Anschluss an OP4).
4. *Ergebnis.* Eine Pareto-Darstellung: Welche Regelkombinationen sind für welche Bedrohungslage nicht dominiert? Keine einzelne Empfehlung, sondern Zielkonflikte sichtbar machen (Grundsatz 7).
5. *Prüfung.* Red-Team aus anderer Modellfamilie versucht, Angriffe zu finden, die das Modell nicht abbildet. Mindestens ein Ergebnis wird analytisch (Beweis oder geschlossene Formel) gegen die Simulation geprüft.

**Erfolgskriterium.** Externe Fachperson findet keinen sinnentstellenden Fehler in Spezifikation oder Code; mindestens eine externe Nutzung (Zitat, Fork, Antwort) bis Ende Zyklus 004.

### Zweite Wahl: OP6 als vergleichende Rechtsanalyse (EU-Fokus)
Falls Zyklus 003 zwei Teams hat: Eine kompakte Vergleichsstudie, welche Rechtsformen in Deutschland, Italien und der EU eine Gebühren- oder Gewinnzusage am stärksten gegen spätere Neuverhandlung schützen. Das ist wichtig, aber stärker von externer juristischer Begutachtung abhängig und deshalb riskanter für die Richtigkeit.

### Nicht empfohlen für Zyklus 003
- OP7/OP8 (Abgabeninzidenz, Bemessungsgrundlage): sehr wichtig, aber stark datenabhängig; ohne Zugang zu Preis- und Nutzungsdaten droht ein Modell ohne Kalibrierung.
- OP12 (Kaltstart): erst sinnvoll, wenn klar ist, ob die Verteilschicht trägt.

---

## Quellen

Nummerierung wie im Text. Status bezieht sich auf das, was der Ersteller in diesem Zyklus gelesen hat.

- **Q1** [V, Abstract] O'Keefe, Cihon, Garfinkel, Flynn, Leung, Dafoe (2019/2020): *The Windfall Clause: Distributing the Benefits of AI for the Common Good.* https://arxiv.org/abs/1912.11595
- **Q2** [V, Abstract] Sastry, Heim, Belfield, Anderljung, Brundage u. a. (2024): *Computing Power and the Governance of Artificial Intelligence.* https://arxiv.org/abs/2402.08797
- **Q3** [V] Anthropic: *The Long-Term Benefit Trust.* https://www.anthropic.com/news/the-long-term-benefit-trust
- **Q4** [V] OpenAI (11.03.2019): *OpenAI LP.* https://openai.com/index/openai-lp/
- **Q5** [V] OpenAI, Bret Taylor (28.10.2025): *Built to benefit everyone.* https://openai.com/index/built-to-benefit-everyone
- **Q5b** [S] Sekundärberichte zum Umbau (Anteile 26 %/27 %, Generalstaatsanwälte): https://techcrunch.com/2025/10/28/openai-completes-its-for-profit-recapitalization/ ; https://www.nbcnews.com/tech/tech-news/openai-restructuring-company-structure-chatgpt-invest-own-rcna240138 ; OpenAI-Strukturseite https://openai.com/our-structure/ (nicht selbst gelesen)
- **Q6** [V] Sam Altman (16.03.2021): *Moore's Law for Everything.* https://moores.samaltman.com/
- **Q7** [V] Europäische Kommission: *AI Factories.* https://digital-strategy.ec.europa.eu/en/policies/ai-factories
- **Q8** [V] NSF: *NAIRR Pilot.* https://nairrpilot.org/
- **Q9** [V] Public AI Network. https://publicai.network/
- **Q11** [V, Abstract] Korinek, Lockwood (Feb. 2026): *Public Finance in the Age of AI: A Primer.* NBER WP 34873. https://www.nber.org/papers/w34873
- **Q11b** [S] Brookings-Fassungen und Folien (Aussagen zu Compute- und Token-Steuern): https://www.brookings.edu/articles/public-finance-age-ai-primer ; https://www.brookings.edu/articles/future-tax-policy-a-public-finance-framework-for-the-age-of-ai ; https://conference.nber.org/conf_papers/f227503/f227503.slides.pdf
- **Q12** [V, Abstract] Irwin, Wu, Barez (2026): *Position: Token Taxes Can Mitigate AI's Economic Risks.* https://arxiv.org/abs/2603.04555
- **Q13** [S/A] Ostrom (2010): *Beyond Markets and States: Polycentric Governance of Complex Economic Systems.* American Economic Review 100(3), 641–672. https://www.aeaweb.org/articles?id=10.1257/aer.100.3.641 (Metadaten gelesen; Abstract und Nobelvortrag https://www.nobelprize.org/prizes/economic-sciences/2009/ostrom/lecture/ nicht abrufbar, HTTP 403). Gestaltungsprinzipien nach Ostrom (1990), *Governing the Commons*, hier nicht gelesen.
- **Q14** [V, Abstract] Buterin, Hitzig, Weyl (2018): *A Flexible Design for Funding Public Goods.* https://arxiv.org/abs/1809.06421
- **Q15** [V] ccerv1 / Open Source Observer (05.11.2024): *Lessons learned from two years of Retroactive Public Goods Funding.* https://gov.optimism.io/t/lessons-learned-from-two-years-of-retroactive-public-goods-funding/9239
- **Q16** [S] Gitcoin-Fallstudie zu Optimism RetroPGF 3 (146 Badgeholder, 644 Projekte): https://explore.gitcoin.co/case-studies/optimism-retropgf-round-3 ; Optimism, *RetroPGF 3 learnings*: https://www.optimism.io/blog/retropgf-3-learnings-reflections (nicht selbst gelesen)
- **Q17** [S] Gitcoin zu Sybil-Abwehr und GG23/GG24: https://gov.gitcoin.co/t/gg23-oss-program-quadratic-funding-results/20334 ; https://gitcoin.co/research/quadratic-funding-sybil-resistance ; https://gov.gitcoin.co/t/gitcoin-grants-rounds-gr1-gg24/25253
- **Q18** [V, Abstract] Yu, Bennett, Gao, Joseph (2025): *Evaluating Voting Design Vulnerabilities for Retroactive Funding.* https://arxiv.org/abs/2505.16068
- **Q19** [S] Seattle Democracy Voucher Program: Bericht 2023 https://www.seattle.gov/documents/departments/ethicselections/democracyvoucher/program%20data/reports/final2023%20seattle%20democracy%20voucher%20report.pdf (Abruf HTTP 403); Externe Berichte https://www.seattle.gov/democracyvoucher/program-data/external-reports ; Heerwig/McCabe (UW) https://seattle.gov/documents/Departments/EthicsElections/DemocracyVoucher/Biennial%20Reports/UW_Seattle_Voucher_Final.pdf ; Gegenposition (Cambridge) https://resolve-he.cambridge.org/core/product/BD8E21A4B646DE4EA56BF8787DF0FF81/core-reader
- **Q20** [V] Alaska Department of Revenue, Permanent Fund Dividend Division. https://pfd.alaska.gov/
- **Q21** [V] Ecosia (25.10.2018): *Trees not profits.* https://blog.ecosia.org/trees-not-profits/
- **Q21b** [S] Ecosia 2024: https://blog.ecosia.org/2024-roundup/ ; https://blog.ecosia.org/regeneration-report-24/ ; Purpose Economy https://purpose-economy.org/en/companies/ecosia/ ; Ethical Consumer https://www.ethicalconsumer.org/technology/how-ethical-search-engine-ecosia
- **Q22** [S] Patagonia-Eigentum (Primärseite https://www.patagonia.com/ownership/ im Abruf in Wartung): Fortune https://fortune.com/2022/09/15/patagonia-founder-yvon-chouinard-what-will-happen-to-his-company-now/ ; Kenan Institute https://kenaninstitute.unc.edu/commentary/is-patagonias-yvon-chouinard-a-stakeholder-capitalist-or-an-altruist/
- **Q23** [S] Brave/BAT: https://brave.com/blog/rewards-update/ ; The Block (2018) https://www.theblock.co/post/5839/brave-browser-is-collecting-donations-on-your-behalf-did-you-know

## Hinweise für Prüfer und Red-Team

1. Zahlen mit [V]: 19 AI Factories / 13 Antennas / 10 Mrd. € / bis zu 10 Mrd. € + 20 Mrd. € privat (Q7); 1.030+ Projekte, 14 + 26 Partner, Operations Center 01.09.2026 (Q8); 100x (Q4); ~130 Mrd. $, 25 Mrd. $ (Q5); 2,5 %, 13.500 $ (Q6); 1.200 $ inkl. 200 $ (Q20). Bitte stichprobenartig gegen Originale prüfen.
2. Schwächste Stellen: Familie G (Genossenschaften) fast unbelegt; Ostrom nur sekundär; Seattle-Zahlen nur [S]; Participatory-Budgeting-Literatur fehlt ganz.
3. Prüfbare Schlussfolgerungen [E], die angegriffen werden sollten: (a) "Die Verteilschicht ist der übertragbare Kern" (3.4); (b) "Gutscheine nach Ausgaben sind plutokratisch" (3.3); (c) "Öffentliche Compute-Programme verteilen Zugang, nicht Erträge" (1.5).
4. Interessenkonflikt: Ersteller ist ein Anthropic-Modell; Abschnitte 1.4 und Familie B bitte mit anderer Modellfamilie prüfen.
