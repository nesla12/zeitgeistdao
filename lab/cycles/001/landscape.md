# Landscape-Recherche – Zyklus 001

Stand: 01.12.2026 · Rolle: Landscape-Researcher · Methode: Websuche (standard), einzelne GitHub-Seiten direkt abgerufen.

**Legende Status-Spalte „Geprüft“:**
- **V** = verifiziert (in dieser Recherche durch Quelle/Seitenabruf bestätigt)
- **T** = teilweise verifiziert (Kernaussage bestätigt, Details wie Lizenz oder letzte Aktivität nur aus Sekundärquellen)
- **A** = Annahme (Allgemeinwissen, in dieser Recherche nicht geprüft; URL vor Nutzung kontrollieren)

Hinweis: Viele Aktivitätsdaten stammen aus Selbstdarstellungen der Organisationen. „Letztes Lebenszeichen“ = jüngster in der Recherche gefundener Beleg, nicht unbedingt die tatsächlich letzte Aktivität.

---

## 1. KI für Deliberation / kollektive Intelligenz

| Name | URL | Was es tut | Open Source / Lizenz | Kooperation / Wiederverwendung | Status / letztes Lebenszeichen | Geprüft |
|---|---|---|---|---|---|---|
| Habermas Machine (Google DeepMind) | https://github.com/google-deepmind/habermas_machine | LLM-System, das aus Einzelmeinungen Gruppen-Konsenstexte formuliert (Science-Paper 2024) | Teilweise: Repo mit Datensatz + „prompted“ Variante (Gemini-Backend), Apache-2.0 / Daten CC-BY 4.0; das feinjustierte Originalmodell ist **nicht** offen | Prompt-Variante + Datensatz als Baustein für „Gemeinsame-Position“-Schritt in Lab-Deliberationen; Evaluationsdaten zum Benchmarken | Repo öffentlich (123 Sterne); Folgearbeit „Can AI Mediation Improve Democratic Deliberation?“ auf arXiv 2026 | V |
| Talk to the City (T3C) – AI Objectives Institute | https://github.com/AIObjectives/tttc-light-js | Clustert große Mengen qualitativer Antworten in einen Themen-/Unterthemen-Baum mit Zitaten | Ja, Apache-2.0 | Direkt einsetzbar, um Bürger-/Teilnehmer-Input des Labs auszuwerten; Kooperation zu Gewerkschafts-/Arbeitswelt-Use-Cases | Aktiv: 1.217 Commits; FLI-Förderung 206.000 USD (veröffentlicht Mai 2026) für Arbeit mit Gewerkschaften | V |
| Collective Intelligence Project (CIP) – Global Dialogues | https://www.cip.org/global-dialogues | Wiederkehrende globale Deliberationsrunden zur Zukunft von KI, Daten offen nutzbar (Global Dialogues Challenge) | Daten offen zugänglich (Lizenz nicht geprüft); Plattform via Remesh/Prolific (proprietär) | Datensätze für Lab-Analysen nutzen; Lab als DACH/IT-Partner für eine lokale Dialog-Runde anbieten | Aktiv: 2025 sechs Dialoge, >70 Länder, >10.000 Teilnehmende (Selbstauskunft) | T |
| Polis (Computational Democracy Project) | https://github.com/compdemocracy/polis | Meinungs-Mapping-Plattform: Aussagen abstimmen, Meinungsgruppen + Brückenaussagen finden | Ja, AGPL-3.0; als Digital Public Good anerkannt (Review Jan. 2026) | Selbst hosten für Lab-Konsultationen; Ergebnisse in T3C/Sensemaker einspeisen | Aktiv; „Polis 2.0“ und „Polis Pro“ nur auf Preview-Seite gesehen (unbestätigt) | V |
| Jigsaw Sensemaking Tools (Google) | https://github.com/Jigsaw-Code/sensemaking-tools | Bibliothek: Themen erkennen, Aussagen kategorisieren, Zusammenfassen von Polis-artigen Abstimmungsdaten | Ja (Lizenz in Recherche nicht bestätigt); Standard-Backend Gemini/Vertex | Als Auswertungsschicht hinter Polis; in Bowling Green (KY, ~8.000 Teilnehmende) erprobt | Doku v1.0.0; Einsatz 2025 | T |
| deliberation.io (Stanford Digital Economy Lab + MIT GOV/LAB) | https://digitaleconomy.stanford.edu/publication/deliberation-io-facilitating-democratic-and-civilengagement-at-scale-with-open-source-and-open-science | Modulare Deliberationsplattform: sokratischer Dialog, Präferenz-Visualisierung, Kommentar-Ranking, Policy-Synthese | Ja, MIT (laut Projektseite) | Fertige Module für Lab-Prozesse; Forschungs-Kooperation (Open Science passt zum Lab) | Aktiv: Einsatz in Washington D.C. ab Juli 2025; Systempaper Dez. 2025 | V |
| Stanford Online Deliberation Platform (Deliberative Democracy Lab) | https://deliberation.stanford.edu/tools-and-resources/online-deliberation-platform | Automoderierte Video-Kleingruppen nach Deliberative-Polling-Methode | Unklar (nicht geprüft) | Für moderierte Kleingruppen-Sessions mit Menschen im Lab | Aktiv; Forschung 2025 präsentiert | T |
| Make.org – Panoramic / SenseMaking / Democratic Commons | https://about.make.org/articles-en/introducing-panoramic-ai-bridging-the-gap-between-citizens-and-institutions | Panoramic: KI-Oberfläche zum Erkunden großer Bürgerbeteiligungen; SenseMaking: Analyse von Beiträgen | SenseMaking als Open Source beschrieben; Panoramic-Lizenz unklar; Programm „Democratic Commons“ (mit Sciences Po, CNRS) zielt auf offene, bias-korrigierte LLMs | Europäischer Partner mit DACH-Bezug (Wahlcheck 2025, Sachsen); Bias-Evaluation gemeinsam nutzen | Aktiv 2025 (EPRS-Erwähnung, EU R&I Days 2025) | T |
| vTaiwan / g0v (Audrey Tang, Plurality) | https://pdis.nat.gov.tw/en/blog/%E6%95%B8%E4%BD%8D%E6%B0%91%E4%B8%BB-AI-%E6%99%82%E4%BB%A3/ | Prozessmodell: offenes Zuhören in großer Skala (Polis) + strukturierte Deliberation; „Bridging“-Algorithmen | Community-Werkzeuge großteils offen (nicht im Detail geprüft) | Methodenvorlage (nicht Software) für Lab-Prozessdesign; Plurality-Netzwerk als Gesprächspartner | Aktiv: Tang-Keynote Japan Okt. 2025 | T |
| adhocracy+ (Liquid Democracy e.V., Berlin) | https://liqd.net/documents/136/Tatigkeitsbericht_2024.pdf | Gemeinnützige Beteiligungsplattform mit ~10 Modulen, von Kommunen genutzt | Ja, Quellcode offen (Lizenz nicht geprüft) | Deutschsprachige, DSGVO-nahe Alternative zu Decidim; Lab-Instanz oder Kooperation | Relaunch für 2025 angekündigt (Umsetzung nicht bestätigt) | T |

## 2. Autonome KI-Forschungsagenten / „AI Scientists“

| Name | URL | Was es tut | Open Source / Lizenz | Kooperation / Wiederverwendung | Status | Geprüft |
|---|---|---|---|---|---|---|
| The AI Scientist v2 (Sakana AI) | https://github.com/SakanaAI/AI-Scientist-v2 | End-to-end: Hypothesen, Experimente (Agentic Tree Search), Auswertung, Manuskript – v. a. ML-Forschung | Code öffentlich, aber **eigene Lizenz** („AI Scientist Source Code License“, abgeleitet von Responsible AI License; verlangt Offenlegung von KI-Nutzung). Nicht OSI-Open-Source | Architektur-Vorbild; nur in Sandbox (Docker) ausführen; Lizenzauflagen beachten | Aktiv; Nature-Veröffentlichung laut Sakana; Relizenzierung Ende 2025 (Sekundärquelle) | V |
| Agent Laboratory (JHU/AMD) | https://github.com/SamuelSchmidgall/AgentLaboratory | Agenten-Pipeline: Literaturreview → Experimente → Bericht; Co-Pilot-Modus mit Mensch; AgentRxiv | Ja, MIT | Gut passend für „Agenten + Menschen“: Co-Pilot-Modus als Muster; AgentRxiv-Idee für ein Lab-internes Preprint-Archiv | ~5.000 Sterne; Update März 2025; EMNLP Findings 2025; danach Aktivität unklar | T |
| STORM / Co-STORM (Stanford OVAL) | https://github.com/stanford-oval/storm | Recherchiert im Netz und schreibt zitierte, Wikipedia-artige Überblicksartikel; Co-STORM mit Mensch im Loop | Ja (Lizenz in Recherche nicht bestätigt, A: MIT); `pip install knowledge-storm` | Sehr passend für Landscape-/Briefing-Aufgaben des Labs; mit eigenen Korpora nutzbar | Aktiv (v1.0.0 mit Co-STORM) | T |
| PaperQA2 (FutureHouse / Edison) | https://github.com/Future-House/paper-qa | RAG-Agent für Fragen über wissenschaftliche PDFs mit Zitaten | Ja, Apache-2.0 | Faktenprüfung/Quellenbelege für Klartext-Übersetzungen | Aktiv: Calendar-Versioning seit Dez. 2025 (v2025.12.17) | T |
| FutureHouse / Edison Scientific (Kosmos, Robin) | https://edisonscientific.com/news/announcing-kosmos | KI-Wissenschaftler für Biologie/Literatur; Kosmos liest Tausende Papers und verknüpft Schlüsse mit Code + Zitaten | Kosmos: proprietär/API; offen: PaperQA, Aviary-Framework, einzelne Datensätze/Modelle; Robin Apache-2.0 (Sekundärquelle) | Free Tier für Wissenschaft nutzen; Aviary als Agent-Trainingsframework | Aktiv; Edison als kommerzieller Spin-off (Nov. 2025), Pfizer-Deal | T |
| Ai2 Asta (Allen Institute for AI) | https://allenai.org/blog/asta | Agenten-Plattform für Wissenschaft: Asta-Agenten, AstaBench (2.400+ Aufgaben), Ressourcen inkl. Semantic-Scholar-MCP | Weitgehend offen (Agenten + Benchmark Open Source, Lizenzen nicht einzeln geprüft) | Literatur-Finder + MCP-Zugang zu Semantic Scholar als Recherche-Backbone der Lab-Agenten; AstaBench zur Qualitätsmessung | Aktiv: Launch 26.08.2025, 194 Institutionen | V |
| Google AI Co-Scientist | https://deepmind.google/blog/co-scientist-a-multi-agent-ai-partner-to-accelerate-research/ | Multi-Agenten-System zur Hypothesengenerierung | Nein (Trusted Tester, Gemini for Science, Google Cloud) | Nur als Referenz/Benchmark; kein Baustein | Aktiv: Nature-Publikation + Gemini-for-Science-Rollout Mai 2026 | V |

## 3. Wissenschaft in Klartext (Tools & Organisationen)

| Name | URL | Was es tut | Open Source / Lizenz | Kooperation / Wiederverwendung | Status | Geprüft |
|---|---|---|---|---|---|---|
| Science Media Center Germany (+ SMC Lab) | https://sciencemediacenter.de/en/lab | Gemeinnützige Redaktion, die Forschende für Journalist:innen einordnen lässt; SMC Lab entwickelt Tools „Augmenting Science Journalism“ | SMC Lab-Tools teils offen (nicht geprüft) | Qualitätsanker: Lab-Klartexte mit SMC-Einordnungen abgleichen; Austausch mit SMC Lab zu KI-Tools | Aktiv (BMFTR-Erwähnung 2025, >1.000 Forschende) | T |
| KlarText-Preis (Klaus Tschira Stiftung) | https://klaus-tschira-stiftung.de/en/?p=10598 | Preis + Magazin für verständlich geschriebene Promotionsforschung | Texte nicht offen lizenziert (A) | Preisträger:innen als menschliche Reviewer/Mentor:innen; KTS als Förderer für Wisskomm | Aktiv: Preis 2025 (8 Gewinner), Preis 2026 vergeben | V |
| The Conversation (Europe-Edition) | https://theconversation.com (A) | Forschende schreiben mit Redaktion allgemeinverständliche Artikel | Inhalte CC BY-ND (Republishing erlaubt, Übersetzung nur mit Zustimmung) | Republizieren auf Lab-Seiten; Übersetzungen DE/IT nur nach Absprache – Kooperationsanfrage | Aktiv (A); Lizenzinfo aus Drittquelle | T |
| Our World in Data | https://ourworldindata.org/faqs | Daten + Grafiken zu globalen Problemen in verständlicher Form | Inhalte/Daten CC BY; **Grapher-Code inzwischen eigene Lizenz** (Wiederverwendung nur mit Genehmigung; ältere Versionen MIT) | Daten und Charts direkt in Lab-Erklärtexten verwenden (mit Attribution) | Aktiv | V |
| Paper Plain (Ai2) | https://github.com/allenai/paper-plain | Leseunterstützung für medizinische Papers mit Klartext-„Gists“ | Code öffentlich (Lizenz nicht geprüft) | UI-Muster für Lab-Klartext-Ansicht (Original + Erklärung nebeneinander) | Forschungsprototyp (~2022/23), Aktivität fraglich | T |
| Forschungs-Pipelines für Lay Summaries (BioLaySumm 2025, Cochrane-PLS-Agenten, CELLS) | https://preview.aclanthology.org/acl25-workshop-ingestion/2025.bionlp-share.29.pdf | Akademische Pipelines + Datensätze für Laienzusammenfassungen | Code auf GitHub (je Paper), Lizenzen uneinheitlich | Datensätze/Prompts als Evaluationsbasis für Lab-Klartext-Agenten | Forschungscode 2025, nicht gepflegt | T |
| SUMM AI (München) | https://summ-ai.com/en/functions | KI-Übersetzung in Leichte/Einfache Sprache; u. a. in Hamburger Verwaltung | Nein, kommerziell | Referenz für deutsche Leichte-Sprache-Qualität; ggf. Nonprofit-Konditionen anfragen | Aktiv; Hamburg Auszeichnung Leichte Sprache Juni 2026 | T |

## 4. Gemeinwohl-Finanzierung ohne Krypto (oder: Lehren aus Krypto)

| Name | URL | Was es tut | Open Source / Lizenz | Kooperation / Wiederverwendung | Status | Geprüft |
|---|---|---|---|---|---|---|
| Open Collective + Open Source Europe (BE) / Open Collective Europe Foundation | https://opencollective.com/europe | Transparente Kassen + Fiscal Hosting für Projekte ohne eigene Rechtsform | Plattform Open Source (Lizenz nicht geprüft, A: MIT) | Lab-Kasse und spätere Commons-Pool-Auszahlungen über einen EU-Fiscal-Host abwickeln; öffentliche Ausgabenbelege | Aktiv; Umbenennung OCE-Verein → „Open Source Europe“ 2025, Plattform Richtung Community-Governance | V |
| betterplace.org (Berlin) | https://www.betterplace.org/c/collect-donations/as-non-profit | Größte deutsche Spendenplattform; prüft Gemeinnützigkeit, ~15.000 Organisationen | Nein | Spendenkanal für geförderte Projekte mit Zuwendungsbestätigung; Matching-Aktionen | Aktiv; Gebühr seit 1.4.2025 2,8 % | V |
| Decidim | https://www.eipa.eu/epsa/decidim-free-open-source-participatory-democracy-for-cities-and-organizations/ | Open-Source-Beteiligungsplattform (Barcelona) inkl. Bürgerhaushalt-Modul | Ja, AGPL-3.0 (A) | Budget-Modul als Abstimmungs-UI für den Commons-Pool; Fork-Basis | Aktiv; MultiPOD 2025–2027; Basis von Partecipa (IT) | T |
| CONSUL Democracy | https://interoperable-europe.ec.europa.eu/collection/open-source-observatory-osor/document/case-study-consul-democracy | Open-Source-Beteiligung, stärkstes Modul: Bürgerhaushalt; neuer LLM-„Civic Assistant“ | Ja (A: AGPL-3.0) | Alternative zu Decidim für Pool-Abstimmungen; Civic Assistant beobachten | Aktiv; OSOR-Fallstudie 28.10.2025; People-Powered-Ranking 2025 Platz 2 | V |
| ParteciPa (Italien, Formez PA) | https://partecipa.gov.it/pages/riuso-software-partecipa-decidim?locale=en | Staatliche Decidim-Instanz für Konsultationen, Login via SPID/CIE | Ja (Decidim-Fork, Wiederverwendung über Developers Italia) | IT-Andockpunkt; Lab-Erkenntnisse in Konsultationen einbringen; Code-Fork mit SPID-Login | Aktiv 2025 (Konsultation Linee guida partecipazione) | V |
| Gitcoin Grants (GG24 / „Gitcoin 3.0“) | https://gitcoin.co/case-studies/gg24-first-funding-round-of-gitcoin-3-0 | Quadratic Funding u. a. Mechanismen für Open Source | Werkzeuge Open Source; krypto-basiert | **Nur Lehren übernehmen:** QF allein deckt Problemfelder nicht zuverlässig ab → Domänen + Mechanismen-Mix; Donor-Journey | Aktiv: GG24 Okt./Nov. 2025, ~1,8 Mio. USD, sechs Domänen | V |
| Optimism Retro Funding | https://gov.optimism.io/t/lessons-learned-from-two-years-of-retroactive-public-goods-funding/9239 | Rückwirkende Finanzierung nach nachgewiesener Wirkung | Krypto-basiert | **Lehren:** Mega-Runden → Beliebtheitswettbewerb; jährliche Feedbackschleifen zu langsam; enge Missionen + transparente Metriken | 2025 „Missions“ mit datengetriebener Messung; Wirkungsbeleg bislang unvollständig | V |
| Octant (Golem Foundation) | https://ethereum.org/apps/octant/ | Staking-Erträge → Nutzer-Rewards + QF-gematchte Projektförderung in ~90-Tage-Epochen | Krypto-basiert | **Lehre:** Feste Epochen-Rhythmen und Matching-Pool als Vorbild für Lab-Zyklen | Epoch 6 Jan. 2025 belegt; spätere Epochen nicht geprüft | T |
| Quadratic Voting/Funding im öffentlichen Sektor (Colorado, Boulder) | https://www.radicalxchange.org/media/blog/direct-democracy-in-the-quadratic-rockies/ | Präzedenzfälle für Voice-Credits ohne Krypto (Colorado-Parlament, Boulder QF) | – | Beleg, dass nicht übertragbare Voice Credits off-chain funktionieren; Missbrauchsrisiko (Gerichtskritik zu Colorado) einplanen | Quelle 2021; keine 2025-Kommunalnutzung gefunden | T |
| Prototype Fund (OKF DE, BMFTR) | https://www.prototypefund.de/en/funding | Förderung gemeinwohlorientierter Open-Source-Software, bis 158.000 € | Fördert nur Open Source | Finanzierungsquelle für Lab-Tools (wenn Entwickler:innen in DE) | Aktiv: Bewerbung bis 30.11.2025, Auswahl bis Feb. 2026 | V |
| Civic Coding / Civic Innovation Platform (BMAS, BMFSFJ, BMUV) | https://www.civic-innovation.de/fileadmin/Dokumente/CIP_Foerderrichtlinie_2025_2026.pdf | Bundesförderung gemeinwohlorientierter KI-Projekte (bis 500.000 €), Accelerator, Netzwerk | – | Förderantrag für Lab-Pilot (Arbeitswelt/Soziales); Netzwerkzugang | Förderrichtlinie 2025/2026 vorhanden | T |

## 5. Verzeichnisse / Karten / Bewerter von Wirkungsprojekten

| Name | URL | Was es tut | Open Source / Lizenz | Kooperation / Wiederverwendung | Status | Geprüft |
|---|---|---|---|---|---|---|
| Restor (ETH Zürich / Crowther Lab, Google) | https://restor.eco | Karte + Daten für Renaturierungsprojekte (>50.000 Initiativen registriert, Stand 2021), Funding-Matching | Plattform als „open data“ beschrieben (Code-Lizenz nicht geprüft) | Projektquelle für „sichtbar machen“; Lab-Klartext-Profile zu Restor-Projekten; Schweizer Partner | Aktiv (Partnerliste aktuell), wenig 2025-Neuigkeiten | T |
| Plant-for-the-Planet Plattform (Bayern) | https://awesome.ecosyste.ms/projects/github.com%2FPlant-for-the-Planet-org%2Fplanet-webapp | Provisionsfreie Spenden- + Monitoring-Plattform für Aufforstung (TreeMapper, APIs) | Code öffentlich, Lizenz „other“ (prüfen) | APIs nutzen, um Projekte + Monitoringdaten im Lab darzustellen; DACH-Partner | Aktiv: Releases bis Dez. 2025 | T |
| Giving What We Can | https://givingwhatwecan.org/partners/founders-pledge-climate-change-fund | Meta-Bewerter: empfiehlt nur Organisationen von geprüften Evaluatoren | Nein | Methodik „Evaluatoren evaluieren“ als Vorbild für Lab-Ratings | Aktiv; Climate Change Fund aus Liste genommen | V |
| GiveWell | https://www.givewell.org (A) | Tiefe Kosteneffektivitäts-Analysen globaler Gesundheit | Analysen öffentlich (A) | Methodenreferenz; Klartext-Übersetzung ihrer Berichte | nicht geprüft | A |
| Founders Pledge Climate Fund | https://www.founderspledge.com/funds/climate-fund | Klimafonds, >120 Mio. USD eingesammelt, >75 Mio. USD vergeben | Nein | Grantee-Liste als kuratierte Quelle; Methodik übernehmen | Aktiv (Climate Giving 2025) | V |
| Giving Green | https://forum.effectivealtruism.org/posts/iWXKxf4bKhsFit9ia/giving-green-s-2025-top-climate-nonprofits-regranting-fund | Klima-Evaluator; Q4 2025: 26 Mio. USD an 29 Nonprofits | Nein | Kuratierte Liste; arbeitet mit Effektiv Spenden zusammen | Aktiv; seit Ende 2025 unabhängiger Nonprofit | V |
| Effektiv Spenden (DE/CH) | effektiv-spenden.org (A, Domain aus Quellen) | Deutschsprachige Spendenplattform nach EA-Kriterien, Klimafonds | Nein | Naheliegender DACH-Partner für bewertete Projekte; Steuerabzug DE/CH | Aktiv (A); Kritik an CO₂-pro-€-Aussage beachten | T |
| PHINEO Wirkt-Siegel | https://phineo.org/en/who-we-are | Analysiert Wirkung DACH-gemeinnütziger Projekte, vergibt Siegel nach Themenreport | Nein | Deutsche Quelle bewerteter Sozial-/Demokratieprojekte | Aktiv: Nov. 2025 37 Projekte (Demokratie/Diskriminierung) | V |
| Digital Public Goods Alliance – Registry | https://www.digitalpublicgoods.net/registry?category=1 | Register geprüfter Open-Source-Software, -Daten, -KI, -Inhalte (~259 DPGs) | Registry selbst offen | Lab-Tools als DPG registrieren; Registry als Quelle; DPG4AI-Collection (Okt. 2026) | Aktiv 2026 | V |
| AI for Good – Innovate for Impact / AI Playbook (ITU) | https://aiforgood.itu.int/innovate-for-impact | Sammlung von KI-Use-Cases (427 im AI Playbook), 59 Projekte 2026 prämiert | Nein | Projektquelle; Lab-Projekte einreichen | Aktiv: Summit 7.–10.7.2026 Genf | V |

## 6. Communities / Stiftungen DACH, Italien, EU (nur Verifiziertes)

| Name | URL | Was es tut | Kooperation | Status | Geprüft |
|---|---|---|---|---|---|
| Bertelsmann Stiftung – reframe[Tech] | https://www.bertelsmann-stiftung.de/de/unsere-projekte/reframetech-algorithmen-fuers-gemeinwohl/projektbeschreibung | Algorithmen fürs Gemeinwohl; Public-AI-White-Paper (Mai 2025); Newsletter „Erlesenes“ | Lab als Praxisbeispiel „Public AI von unten“; Data Science Lab/DatenDialog mit CorrelAid | Aktiv (Strategie-Update „vier Missionen“; Newsletter 2025/2026) | V |
| Stiftung Mercator | https://www.stiftung-mercator.de/en/press_releases/committed-to-a-resilient-democracy-and-society-stiftung-mercator-supported-over-100-projects-in-2024/ | Großstiftung, Schwerpunkt resiliente Demokratie + digitale Transformation; fördert HIIG mit (Okt. 2025) | Förderanfrage im Bereich Demokratie/Digitales; kein eigenes „KI-Gemeinwohl“-Programm gefunden | Aktiv (108 Projekte, >58 Mio. € in 2024) | V |
| interface (ehem. Stiftung Neue Verantwortung) | https://www.interface-eu.org/about-us | Berliner Tech-Policy-Thinktank, nun europäisch | Policy-Einordnung der Lab-Ergebnisse; Expert:innen-Review | Aktiv (Lobbyregister 2026) | V |
| AlgorithmWatch (Berlin/Zürich) | https://algorithmwatch.org/en/ | NGO zu Algorithmen, KI-Aufsicht, Transparenzregister | Watchdog-Partner für Governance/Ethik des Labs | Aktiv (Stellungnahmen Okt./Nov. 2025) | V |
| CorrelAid + Civic Data Lab | https://www.civic-coding.de/en/home/ankerprojekte/civic-data-lab | Data-for-Good-Netzwerk; Civic Data Lab (mit GI, Caritas, für BMFSFJ) | Freiwillige Data Scientists als menschliche Teammitglieder; DatenDialog-Formate | Aktiv (DatenDialog Leipzig Sept. 2026 geplant) | V |
| Civic Coding – Innovationsnetz KI für das Gemeinwohl | https://civic-coding.de/en/ueber-civic-coding/questions-and-answers-faq | Ressortübergreifende Bundesinitiative, Accelerator, Förderung | Netzwerk + Förderung | Aktiv | V |
| Prototype Fund / Open Knowledge Foundation DE | https://prototypefund.de/en | s. Abschnitt 4 | Förderung + Community | Aktiv | V |
| Liquid Democracy e.V. | https://liqd.net/documents/136/Tatigkeitsbericht_2024.pdf | s. Abschnitt 1 | Technischer Beteiligungs-Partner DE | Aktiv (Bericht 2024) | T |
| Science Media Center Germany | https://sciencemediacenter.de/das-smc | s. Abschnitt 3 | Qualitätspartner Klartext | Aktiv | V |
| Klaus Tschira Stiftung | https://klaus-tschira-stiftung.de/en/?p=10598 | Förderer Wisskomm (SMC-Gesellschafter, KlarText) | Förderanfrage Klartext-Agenten | Aktiv | V |
| Fondazione Bruno Kessler (Trento) | https://magazine.fbk.eu/en/news/ai-for-the-future-of-italy/ | Forschung zu KI in öffentlicher Verwaltung (PA-AIxPA), Cybersicherheit, Science Ambassadors | Italienischer Forschungspartner (IT-Sprachmodelle, PA-Anwendungen); Nähe zu DACH | Aktiv: Abkommen mit Consorzio Trentino AI 18.11.2025 | V |
| ParteciPa / Formez PA | https://partecipa.gov.it/pages/presentazione?locale=en | s. Abschnitt 4 | IT-Staatspartner Beteiligung | Aktiv | V |
| Make.org (Paris) | https://about.make.org/articles-en/a-year-on-how-the-democratic-commons-is-shaping-the-future-of-ai-and-democracy | s. Abschnitt 1 | EU-Partner KI + Demokratie | Aktiv | T |
| ITU AI for Good (Genf) | https://aiforgood.itu.int/innovate-for-impact | s. Abschnitt 5 | Sichtbarkeit, Einreichung | Aktiv | V |
| Restor (ETH Zürich) | https://about.restor.eco | s. Abschnitt 5 | CH-Partner Ökologie | Aktiv | T |
| Funding the Commons (Berlin-Forum) | https://ftcberlin2025.sched.com/event/25iPK/signals-from-the-frontier-a-public-goods-builder-round-table | Konferenzreihe zu Public-Goods-Finanzierung, Public-Interest-AI | Lab vorstellen; Austausch zu Commons-Pool-Design | Aktiv: Berlin 10.–11.6.2025 | V |
| Public AI Network / Metagov | https://www.aspendigital.org/blog/two-years-of-public-ai/ | Netzwerk (>350 Mitglieder) für öffentliche KI-Infrastruktur; Metagov als Fiscal Host | Lab als Mitglied; Governance-Forschung (Metagov) | Aktiv 2025 (Paris AI Action Summit) | V |

Nicht verifiziert und daher bewusst weggelassen: konkrete KI-Programme von Wikimedia DE, Fondazione Italia Digitale, österreichischen Stiftungen.

---

## Lücken – was offenbar niemand macht

1. **Ende-zu-Ende-Kette fehlt.** Es gibt Deliberations-Tools (Polis, T3C, deliberation.io), Forschungsagenten (STORM, Agent Laboratory, Asta) und Förderplattformen (Decidim-Budget, Open Collective) – aber niemand verbindet *Forschung → Klartext → Deliberation → Finanzierungsentscheidung → Wirkungsbericht* in einem offenen Zyklus.
2. **Klartext für Gemeinwohl-Projekte statt nur für Papers.** Laien-Zusammenfassungen existieren fast nur als Forschungscode für Biomedizin. Ein gepflegtes, offenes Tool, das *Projekt-Wirkungsberichte und Evaluator-Analysen* (GiveWell, Giving Green, Phineo) in DE/IT-Klartext übersetzt, mit Quellenbelegen (PaperQA-artig), fehlt.
3. **Mehrsprachigkeit DE/IT.** Fast alle KI-Deliberationstools sind englischzentriert; in DACH/Italien gibt es Beteiligungsplattformen (adhocracy+, ParteciPa) ohne KI-Sensemaking, und KI-Sensemaking ohne DE/IT-Evaluation.
4. **Nicht übertragbare Voice Credits off-chain.** Quadratische/plurale Abstimmung über einen Commons-Pool ohne Krypto ist fast nur aus Colorado bekannt; kein offenes, DSGVO-taugliches Modul für Decidim/CONSUL gefunden (Annahme – nicht erschöpfend geprüft).
5. **Brücke zwischen Ratingsystemen.** Restor, Plant-for-the-Planet, Phineo, DPGA, Giving Green bewerten jeweils eigene Domänen nach eigenen Kriterien. Ein offenes, erklärtes Meta-Verzeichnis „wer bewertet wen, wie“ für Ökologie + Soziales + Digitales in DACH/IT fehlt.
6. **Agenten-Transparenz für Laien.** Forschungsagenten veröffentlichen Code, aber keine für Bürger:innen lesbaren Protokolle („was hat der Agent gesucht, gefunden, verworfen“). Ein öffentliches Agenten-Logbuch wäre neu.
7. **Lernschleifen kleiner Pools.** Gitcoin/Optimism lernen öffentlich – in Krypto-Kontexten. Dokumentierte Experimente kleiner, nicht-kryptografischer Commons-Pools in Europa gibt es kaum.

---

## Top 10 Kooperationskandidaten (nach Passung)

| # | Kandidat | Grund |
|---|---|---|
| 1 | **Talk to the City / AI Objectives Institute** | Apache-2.0, aktiv, genau der Sensemaking-Schritt des Labs; Non-Profit mit Arbeitswelt-Fokus; DE/IT-Lokalisierung als Beitrag anbietbar |
| 2 | **Polis (Computational Democracy Project)** | AGPL, Digital Public Good, selbst hostbar; Standard-Eingabeschicht, kombinierbar mit T3C/Jigsaw |
| 3 | **Decidim / ParteciPa (Formez PA)** | Open-Source-Bürgerhaushalt-Modul als Basis für den Commons-Pool; ParteciPa öffnet direkt den italienischen Kontext (SPID-Login) |
| 4 | **Open Collective / Open Source Europe** | Löst die Geldfrage ohne Krypto und ohne eigene Rechtsform; volle Ausgabentransparenz passt zum Lab-Ethos |
| 5 | **Collective Intelligence Project** | Inhaltlich am nächsten (KI + kollektive Intelligenz + Commons); offene Datensätze; mögliche DACH/IT-Runde |
| 6 | **Bertelsmann Stiftung (reframe[Tech] + Data Science Lab)** | Public-AI-Agenda, Förder- und Netzwerkkraft in DE, Brücke zu CorrelAid/DatenDialog |
| 7 | **Ai2 Asta + STORM** | Offene Forschungsagenten-Bausteine (Literatursuche, Semantic-Scholar-MCP, zitierte Überblicksartikel) als Rückgrat der Lab-Agenten |
| 8 | **Science Media Center Germany / Klaus Tschira Stiftung** | Qualitätssicherung und Glaubwürdigkeit für Klartext-Output; KTS als passender Förderer |
| 9 | **Prototype Fund / Civic Coding** | Realistische erste Finanzierung für Lab-Tools in DE; Community gemeinwohlorientierter Entwickler:innen |
| 10 | **Fondazione Bruno Kessler** | Verifizierter italienischer KI-Forschungspartner mit PA-Fokus; italienische Sprachkompetenz und Nähe zu DACH (Trentino) |

Knapp dahinter: deliberation.io (MIT-lizenziert, Forschungspartner), Restor (CH, Ökologie-Projektquelle), Effektiv Spenden (DACH-Spendenkanal für bewertete Projekte), Make.org (EU-Partner KI + Demokratie).

---

## Offene Prüfaufträge für Zyklus 002

- Lizenzen bestätigen: Jigsaw sensemaking-tools, STORM, Decidim, CONSUL, adhocracy+, Restor, Plant-for-the-Planet („other“).
- Letzte Commit-Daten der GitHub-Repos direkt prüfen (WebFetch lieferte keine Daten).
- Gezielte Suche: Italien (Fondazioni bancarie, z. B. Cariplo; Wikimedia Italia), Österreich (z. B. Wiener Bürgerbeteiligung), Schweiz (Stiftungen zu KI + Demokratie).
- Existiert ein Open-Source-Modul für Quadratic Voting in Decidim/CONSUL?
