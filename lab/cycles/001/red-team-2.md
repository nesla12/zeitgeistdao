# Red-Team 2: Gemeinde-Checkliste Wiederherstellungsplan (Version 2)

Rolle: Red-Team. Das Artefakt wurde nicht geändert. Fünf Punkte, nach Schwere sortiert, jeder mit konkretem Änderungsvorschlag. Zusätzlich die Entscheidung zur Niederösterreich-Beobachtung (Abschnitt "NÖ-Frage").

Eigene Gegenprüfung für dieses Red-Team (nicht Teil des Artefakts):
- Entwurfs-PDF (BMLUK, V04, 510 S.) heruntergeladen und per Textextraktion geprüft. S. 83–85 enthalten 330 Kennziffern `lau2024.AT.xxxxx`. Im gesamten PDF kommt keine Kennziffer `lau2024.AT.3xxxx` vor. Der Befund "keine NÖ-Gemeinde gelistet" ist damit am Original bestätigt. Der Text auf S. 88 nennt Ktn, Sbg, T, Vbg, W als ausgenommen, NÖ wird weder als gelistet noch als ausgenommen genannt.
- Der Befund ist **nicht neu**: Der WWF hat ihn am 11.9.2026 per Presseaussendung veröffentlicht ("Niederösterreich fehlt komplett", "wird auch nicht unter den fünf Bundesländern mit vollständiger Ausnahme angeführt"; APA-OTS OTM0001 vom 12.9.2026). Dieselbe Aussendung sagt, der Städte-Teil sei **nachgereicht** worden, nach der Übermittlung vom 1.9. Das Artefakt zitiert den WWF nicht.
- Eine NÖN-Schlagzeile (Grüne NÖ) nennt "136 Gemeinden betroffen", das Land nennt 137. Ich konnte den Artikel nicht im Volltext prüfen.

---

## 1. Schwerste Schwäche: "Nicht gelistet" kann als "nicht betroffen" gelesen werden, und die NÖ-Beobachtung lässt sich politisch verwenden

**Angriff.**
- Punkt 1 sagt "Suchen Sie Ihre fünfstellige Kennziffer im Entwurf". Ein NÖ-Bürgermeister sucht, findet nichts und liest: nicht betroffen. Das ist die gefährlichste Fehllektüre der ganzen Checkliste. Die Verordnung (Art. 14 Abs. 4, im Artefakt selbst als Nr. 6 zitiert) verlangt Ökosystemgebiete für alle Städte und kleineren Städte und Vororte. Das Land NÖ selbst zählt 137 betroffene Gemeinden. Das Fehlen in einer Liste im Entwurf ändert daran nichts.
- Die Rechnung "330 + 137 = 467, das spricht dafür, dass die NÖ-Gemeinden fehlen" ist eine Hypothese aus einer Zahl. Das Land hat die 467 am 1.7.2026 genannt, vor dem Entwurf und vor dem nachgereichten Städte-Teil. Die Kriterien können abweichen. Dass die Summe exakt aufgeht, ist ein Indiz, kein Beleg. Zudem liegt die NÖN-Zahl 136 daneben.
- Der Abschnitt "Niederösterreich lehnt ab" steht direkt unter der Lücken-Liste und wird von der NÖ-Beobachtung im Text nur durch einen Gedankenstrich getrennt. Das legt eine Kausalität nahe: NÖ lehnt ab, also fehlt NÖ. Dafür gibt es keinen Beleg.
- Missbrauchspfade:
  (a) "BMLUK liefert schlampige Arbeit an die EU" (Opposition, Verbände).
  (b) "Bund schont NÖ" oder "NÖ hat sich herausverhandelt" (politische Gegner von Land oder Bund).
  (c) "Sogar eine unabhängige Checkliste sagt: NÖ muss gar nicht" (Gegenrichtung, siehe oben).
  In allen drei Fällen kann das Lab als Quelle zitiert werden, obwohl es nur einen Negativbefund und eine Rechnung hat. Der Verfassungsgrundsatz 7 (kein parteipolitisches Stellung beziehen) und Grundsatz 3 (Unsicherheit nicht glätten) sind berührt.

**Änderungsvorschlag.**
1. In Punkt 1 einen fett gesetzten Satz ergänzen: "Nicht gelistet heißt nicht automatisch nicht betroffen. Gilt besonders für Niederösterreich: Das Land selbst rechnet mit 137 betroffenen Gemeinden. Fragen Sie beim Land bzw. beim Gemeindebund nach."
2. "Das spricht dafür, dass die NÖ-Gemeinden in der Liste fehlen" ersetzen durch: "Im Entwurf ist keine NÖ-Gemeinde gelistet, und NÖ wird auch nicht als ausgenommen genannt (Befund, am PDF geprüft; der WWF hat dasselbe am 11.9.2026 festgestellt). Warum, sagt der Entwurf nicht. Die Summe 330 + 137 = 467 passt zur Landesangabe vom 1.7.2026, ist aber nur ein Indiz (Hypothese), weil das Land die Zahl vor dem Entwurf genannt hat."
3. Die Beobachtung und den Abschnitt "Niederösterreich lehnt ab" im Text trennen und einen Satz ergänzen: "Ein Zusammenhang zwischen beidem ist nicht belegt."
4. Keine Formulierungen mit Absicht oder Verschulden ("fehlen", "vergessen", "herausgenommen"). Nur "ist nicht gelistet".

## 2. Das "Konto"-Bild macht aus einer Staatenpflicht eine Pflicht der einzelnen Gemeinde (Irreführung in beide Richtungen)

**Angriff.**
- Intro: "Wer städtische Grünfläche versiegelt oder Bäume fällt, hebt ab. Jede Abhebung muss an anderer Stelle ausgeglichen werden." Punkt 2: "Betrifft Sie, wenn Ihre Gemeinde zu den 26 gehört." Beides liest sich wie eine unmittelbare Rechtspflicht der Gemeinde, jede Fällung und jede Versiegelung einzeln auszugleichen.
- Die Verordnung richtet sich an die Mitgliedstaaten. Nach meiner Kenntnis von Art. 8 Abs. 1 bezieht sich "kein Nettoverlust" auf die nationale Gesamtfläche (das Artefakt kürzt das Zitat in Nr. 12 mit "…" genau an der Stelle). **Bitte vom Prüfer gegen den Wortlaut von Art. 8 Abs. 1 gegenlesen; ich konnte ihn in diesem Lauf nicht abrufen.** Der Entwurf selbst sagt, der Verlust werde "in einem vorab ermittelten Flächenausmaß" (0,13 km² österreichweit) ausgeglichen, der Ort werde "im Zuge der Umsetzung" festgelegt. Verbindlich wird für die Gemeinde etwas erst über Landesrecht oder Beschluss, das räumt Punkt 4 selbst ein (E). Intro und Punkt 4 widersprechen einander im Ton.
- Schaden in beide Richtungen: Eine Gemeinde könnte Bauvorhaben oder Baumfällungen vorsorglich stoppen (Schaden für Entwicklung, Grundeigentümer:innen, Gemeindefinanzen). Eine andere könnte, wenn sie merkt, dass die Pflicht gar nicht direkt gilt, das Thema ganz abtun (Schaden für den Naturschutz).

**Änderungsvorschlag.**
- Intro umformulieren: "Die EU-Verordnung verpflichtet den **Staat**, nicht die einzelne Gemeinde. Wie viel Ihre Gemeinde beitragen muss und ob sie überhaupt einen Beitrag leisten muss, ist im Entwurf nicht festgelegt. Verbindlich wird das erst durch Landesrecht oder Gemeinderatsbeschluss (E)."
- Das Bild "Konto" nur behalten, wenn es klar als **gemeinsames, nationales** Konto bezeichnet und "Jede Abhebung muss ausgeglichen werden" durch "In Summe muss der Stand erhalten bleiben" ersetzt wird.
- Zitat Nr. 12 wörtlich vollständig bringen (inklusive "nationalen Gesamtfläche", falls so im Wortlaut).

## 3. Einseitigkeit: Die Checkliste liest sich als Pflichten-, Lücken- und Kostenliste, und es fehlen Positionen

**Angriff.** Weder pro noch anti im Vorsatz, aber der Effekt ist skeptisch-defensiv.
- Es fehlt jede Aussage, **wozu** Art. 8 dient (Hitze, Starkregen, Gesundheit, Hochwasser). Ein Gemeinderat erfährt nur: Pflicht, Lücke, kein Geld, NÖ lehnt ab, Minister sagt, die EU liefere keine Infos. Der Abschnitt "Was ungeklärt ist" ist zum größten Teil eine Lückenliste.
- Positionen: Genannt wird die Ablehnung des Landes NÖ (Kostenargument) und die Klage des Ministers über die EU. Nicht genannt wird die Gegenposition des Naturschutzes: Der WWF kritisiert, der Entwurf nehme über 90 % der gelisteten Gemeinden aus und setze nur 13 Hektar an, "Minimundus". Das ist der belegbare Gegenpol zum NÖ-Argument und liegt öffentlich vor. Ebenfalls nicht genannt: Gemeindebund und Städtebund (sie sitzen laut Nr. 52 in der ÖROK-Arbeitsgruppe, nur als Anlaufstelle erwähnt) und Landwirtschaftskammer/Grundeigentümer.
- Grundeigentümer:innen und Landwirt:innen: Punkt 8 beruhigt ("freiwillig", "keine verpflichtende Teilnahme"), erwähnt aber nicht, dass Entsiegelung und Vertragsraumordnung (Punkt 4/5) private Grundstücke betreffen können und dass die 418 Mio. € Ausgleich vor allem Landwirt:innen zufließen sollen, nicht Gemeinden. Die Stimme der betroffenen Eigentümer:innen selbst kommt nicht vor.
- Gemeindefinanzen: Der Abschnitt zeigt, dass nichts gesichert ist, rechnet aber nirgends vor, was eine typische Gemeinde tatsächlich zu erwarten hat (Antwort laut Entwurf: nicht bezifferbar). Das ist ehrlich, sollte aber so gesagt werden, statt über 3,75 Mrd. € Gesamtbedarf zu informieren, der für die Gemeinde kaum etwas aussagt und Angst machen kann.

**Änderungsvorschlag.**
1. Oben drei Sätze "Wozu das Ganze?" mit Quelle (Erwägungsgründe der Verordnung oder BMLUK-Seite).
2. Einen Kasten "Positionen, belegt" mit je zwei Zeilen: Land NÖ (Kosten, Datenbasis; Nr. 9/50), WWF (zu wenig ambitioniert, Nr. neu), BMLUK (praxistauglich, freiwillig; Nr. 42). Optional Gemeindebund/Städtebund/Landwirtschaftskammer, falls ein belegbarer öffentlicher Standpunkt gefunden wird. Gibt es keinen, das offen schreiben: "Position nicht gefunden."
3. Die 3,75 Mrd. € in einen Nebensatz oder in den Anhang verschieben. Statt dessen an den Anfang des Geld-Abschnitts: "Was **Ihre Gemeinde** zahlen müsste, nennt der Entwurf nicht."

## 4. Quellenlage: Fast alle Hauptquellen stammen von den Streitparteien, und die Versionsangabe ist unsicher

**Angriff.**
- Wahrheitsquellen sind der Entwurfsverfasser (BMLUK, auch für Presse und Konsultationsantworten) und eine Streitpartei (Land NÖ, Landeskorrespondenz). Beides ist legitim, aber die Checkliste weist den Interessenkonflikt nicht aus. Die einzige Quelle mit anderem Interesse (WWF), die dieselbe Lücke früher gefunden hat, wird nicht genannt, obwohl Grundsatz 1 verlangt, Vorarbeit sichtbar zu machen. Wird der WWF genannt, muss er ebenfalls als Interessenvertreter gekennzeichnet werden. Der Befund selbst bleibt am Primärdokument belegt.
- Version: Das Artefakt datiert den Entwurf als "Stand 01.09.2026, eingereicht 1.9.2026". Laut WWF (11.9.) wurde der Städte-Teil, auf dem Punkte 1 bis 6 beruhen, **nach** der Übermittlung nachgereicht. Die Fußzeile im PDF sagt trotzdem "Stand: 01.09.2026". Die Checkliste sagt nicht, welche Datei-Version (hier "V04") und welches Abrufdatum sie belegt. Ändert das BMLUK das PDF, sind alle Seitenzahlen in der Tabelle falsch, ohne dass es auffällt. Für ein Dokument, das Bürgermeister:innen an Land und Bund weitertragen, ist das ein Risiko.
- Die Aussage "Fragen Sie beim BMLUK nach, ob Stellungnahmen noch möglich sind" (Punkt 9) ist ehrlich, aber für die Zielgruppe wenig hilfreich. Zweite Konsultation "läuft" ohne Enddatum; die Pressefrist 15.10. ist abgelaufen. Das sollte als offene Frage markiert und nicht als Handlungsaufforderung mit Haftung auf das Lab formuliert sein.

**Änderungsvorschlag.**
1. In der Kopfzeile: "Dateiversion V04, abgerufen am 1.12.2026 (Prüfsumme/Dateigröße im Anhang). Der Städte-Teil wurde laut WWF nach dem 1.9. nachgereicht; die PDF-Fußzeile nennt weiter 01.09.2026."
2. Quellenspalte um "Interesse" ergänzen (z. B. "Autor des Plans", "Landesregierung, Streitpartei", "NGO"), kurz.
3. WWF-Aussendung als Quelle zur NÖ-Beobachtung aufnehmen ("auch vom WWF festgestellt"), mit Hinweis, dass der Befund am PDF selbst geprüft wurde.
4. Vor Veröffentlichung beim BMLUK (Pressestelle) klären, welche Fassung die aktuelle ist und ob der Städte-Teil später geändert wurde.

## 5. Bedienbarkeit: In 5 Minuten nicht nutzbar, und die Checkboxen sind keine Aufgaben

**Angriff.**
- Umfang: neun Abschnitte, zwei Kästen, 57 Quellennummern, [A]/(E)/[Nr.]-Kennzeichnungen mitten im Fließtext, Änderungsprotokoll im selben Dokument. Das Änderungsprotokoll nennt "2-Seiten-Umfang" als Ziel; das Dokument ist ein Mehrfaches davon. Ein Bürgermeister liest die ersten 15 Zeilen. Dort steht ein Konto-Bild, aber keine Antwort auf "Muss ich etwas tun?".
- Die "☐"-Kästchen vor jeder Überschrift sind Info-Abschnitte, keine Aufgaben. Es fehlt ein Block "Was Sie jetzt tun können".
- Abschnitte 7 (Bäche/Querbauwerke/Auen) und 8 (Landwirtschaft/Wald) betreffen die meisten Gemeinden kaum, brauchen aber Platz und lenken von Art. 8 ab.
- Wichtigstes für Gemeinderäte (Geld, Pflicht, nächste Schritte) steht am Ende.
- Quellenkennzeichen wie [A] und (E) sind für das Lab wichtig, für Laien aber Rauschen. Sie gehören in eine ausklappbare oder separate Version.

**Änderungsvorschlag.**
1. Oben ein Kasten "In 60 Sekunden": (1) Was gilt für wen: Pflicht liegt beim Staat; für Sie wird es erst über Land oder Gemeinderat verbindlich (E). (2) Geld: für Stadtgrün kein Betrag, Finanzierungsvorbehalt. (3) Offen: Liste, 26 Gemeinden, NÖ-Frage.
2. Darunter vier echte Aufgaben als Checkboxen: Kennziffer im Entwurf S. 83–85 suchen (nicht gelistet heißt nicht unbedingt nicht betroffen); beim Land/Gemeindebund nachfragen, ob Ihre Gemeinde zu den 26 zählt; Baumkataster und Versiegelungsstand der Gemeinde sichten (falls vorhanden); Konsultation: beim BMLUK nachfragen, ob Stellungnahmen noch möglich sind.
3. Abschnitte 7 und 8 auf je zwei Zeilen kürzen ("betrifft Gemeinden nur, wenn Sie Wehre, Auen oder Flächen im Wasserbereich haben, sonst Land") und Details in eine zweite Ebene verschieben.
4. Zwei Fassungen: Kurzfassung (eine Seite, ohne Quellenkennzeichen im Text) und Langfassung (jetzige Tabelle). Das Änderungsprotokoll als eigene Datei auslagern.

---

## NÖ-Frage: Als geschrieben veröffentlichen oder zuerst privat nachfragen?

**Empfehlung: nicht als geschrieben veröffentlichen, aber auch nicht zurückhalten. Erst die Frage entwerfen (der Mensch versendet, Stufe L1 laut Verfassung), dann nach einer kurzen Frist veröffentlichen, in der entschärften Fassung.**

Begründung:
- Der Befund selbst (keine NÖ-Gemeinde im PDF) ist am Primärdokument nachprüfbar und seit 11.9. vom WWF öffentlich. Ihn zurückzuhalten bringt wenig und widerspricht dem Grundsatz "Offen". Er ist kein Skandalfund, den man erst privat klären müsste.
- Die Deutung ("spricht dafür, dass fehlen", Rechnung 330 + 137) und die Nachbarschaft zur NÖ-Ablehnung sind es, die problematisch sind (Punkt 1). Eine private Rückfrage an BMLUK und Amt der NÖ Landesregierung ("Ist die Nicht-Nennung von NÖ beabsichtigt, ein Übermittlungsfehler oder eine noch ausstehende Ergänzung? Gilt die Verordnung für die 137 Gemeinden?") ist für ein Lab, das auf Richtigkeit gemessen wird, ohnehin der saubere Weg. Es ist ein relevanter Kontakt, kein Massenversand (Grundsatz 5).
- Fristvorschlag: Frage versenden, im Artefakt vermerken "Anfrage am [Datum] gestellt, Antwort: ausstehend", Veröffentlichung nach 7 bis 10 Tagen oder früher, wenn eine Antwort kommt. Antwortet BMLUK/Land NÖ mit einer Erklärung, diese zitieren, mit Quelle.
- Bis dahin die entschärfte Formulierung aus Punkt 1 verwenden. Ohne Rechnung als Argument. Nur "nicht gelistet, Grund nicht erklärt".

---

## Zusammenfassung der Prioritäten

| # | Punkt | Schwere | Wer wird getäuscht oder geschädigt |
|---|---|---|---|
| 1 | "Nicht gelistet = nicht betroffen" und NÖ-Missbrauch | hoch | NÖ-Gemeinden; Bund und Land als Angriffsziel |
| 2 | Staatenpflicht als Gemeindepflicht dargestellt | hoch | Gemeinden, Grundeigentümer:innen, Naturschutz |
| 3 | Einseitig defensiv; Positionen fehlen | mittel bis hoch | Gemeinderäte, Naturschutz, Landwirt:innen |
| 4 | Interessenkonflikt der Quellen, Versionsunsicherheit | mittel | alle, die das Dokument weiterreichen |
| 5 | Nicht in 5 Minuten nutzbar, keine Aufgaben | mittel | Zielgruppe (Nutzung ist die Zielfunktion) |
