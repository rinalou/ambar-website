# Ambar · Website

Ein aktives Repository für die Ambar-Projektwebsite: **Code → ambar-website**.

## Branches und Vorschauen

| Branch | Inhalt | Netlify |
| --- | --- | --- |
| `main` | Bestehende Coming-soon-Seite | https://ambar.ch/ |
| `develop` | Landingpage aus «Landingpage – Handover», Grundlage für die weitere Website | https://beta.ambar.ch/ |

Wir arbeiten lokal auf `develop`. Nach einer Änderung prüft der Assistent den betroffenen Bereich, erstellt einen Commit und pusht auf `develop`. Netlify aktualisiert daraus automatisch die Branch-Vorschau. Beide Netlify-Adressen sind seit der ausdrücklichen Freigabe am 15. Dezember 2026 öffentlich und ohne Anmeldung erreichbar.

**`main` wird nur nach ausdrücklicher Zustimmung für den jeweiligen Release aktualisiert.** Der lokale Pre-Push-Hook blockiert main standardmässig. Der Produktionsbranch und sein bestehender Coming-soon-Stand werden bei der Zusammenführung nicht verändert.

Der lokale Ordner zeigt jeweils den ausgecheckten Branch, standardmässig `develop`. Ein Wechsel zu `main` zeigt im selben Ordner die Coming-soon-Dateien. Die bisherigen Ordner «Coming-soon», «Landingpage – Handover» und «Trash» bleiben als separate Stände erhalten; sie werden erst in einem späteren, ausdrücklich angeforderten Schritt aufgeräumt. Das aktive Git-Repository liegt ausschliesslich hier.

## Lokal ansehen

`index.html` im eigenen Browser öffnen. Kein Build und keine Installation nötig. Lokale Änderungen können vor dem Push geprüft werden. Ein Vorschauserver wird nur auf ausdrücklichen Wunsch gestartet.

Die Landingpage übernimmt den aktuellen Stand aus «Landingpage – Handover», einschliesslich späterem Fade-in, grösseren mobilen Team-Porträts, weissem Favicon, verlinktem Soundbox-Foto und mobilem privatem Bildfokus von 60 %. Titel: «Ambar: Sound, Code, Kreativität».

## Private Fotos

Private Originalfotos werden ausschliesslich von der Eigentümerin manuell im separaten Netlify-Projekt **ambar-media** bereitgestellt. Sie bleiben ausserhalb des Website-Repositories. Der Assistent öffnet, lädt oder prüft keine Fotodateien auf diesem Medienhost.

Der Code verwendet bereits diese Adresse:

`https://media.ambar.ch/private/AMBAR_Erporbung_191126_IMG_4885_c2026_G2.jpg`

Das Foto im Unterordner private des Medien-Uploads ablegen; Dateiname und Gross-/Kleinschreibung müssen stimmen. «Erporbung» entspricht der gelieferten Figma-Ebene. Solange das Foto fehlt oder nicht geladen werden kann, bleibt der graue Platzhalter sichtbar. Die Ausschnittwerte aus dem Handover vom 16. Dezember 2026 sind rechnerisch übertragen (Desktop-Fokus 89.3039683052 %, mobiler Fokus weiterhin 60 %). Das Originalfoto wurde nicht abgerufen.

Netlify veröffentlicht beim manuellen Upload jeweils einen vollständigen Ordnerstand. Daher für ein Update den gesamten Medienordner einschliesslich bereits vorhandener Bilder und index.html hochladen. Eine Startvorlage ohne Fotos liegt ausserhalb dieses Repositories unter `Tools/Ambar-media-starter.zip`. Die Eigentümerin verwaltet den eigentlichen Bilderordner selbst, an einem separaten Ort.

Für jede Durchsicht durch den Assistenten **`?review=1`** an die Adresse anhängen: `https://beta.ambar.ch/?review=1`. Dieser Modus aktiviert die externen Bildpfade nicht. Keine Vorschau ohne Review-Modus öffnen lassen, sobald echte Fotos hochgeladen wurden. Nur die Eigentümerin prüft die Originalausschnitte.

## Hosting

## Lernpfad-Kiosk (Prototyp, 17. Dezember 2026)

Eigene Unterseite: `https://beta.ambar.ch/lernpfad-kiosk/`. Implementierung in `lernpfad-kiosk/`, ohne Abhängigkeiten. Sieben Lernpfade aus dem ausdrücklich als fotofrei freigegebenen Figma-Frame 4601:485. Keine anderen Bereiche der Originaldatei gelesen. Hardware wird als Verfügbarkeitsstatus geprüft: fehlende Ausstattung blendet Lernpfade nicht aus, sondern färbt sie pink und ergänzt einen vorerst deaktivierten Kaufen-Button gemäss Figma, Lernziele (mindestens eine Übereinstimmung; keine Auswahl ergibt keine Treffer), maximalen Zeitumfang und Schulstufe. Reset zeigt wieder alle sieben Karten. Die drei in Figma verlinkten Karten (Soundbox Start, Kinetische Klanginstallation, Bandprobe) öffnen die hinterlegten Edu-App-Presets in einem neuen Tab. Alle Karten bieten eine separate Details-Vorschau; für noch nicht verlinkte Beispiele ist Lernpfad öffnen deaktiviert. Filter mit Icons in der Reihenfolge Level, Hardware, Lernziel und Dauer; Level ist eine Radio-Einzelauswahl mit standardmässig aktiviertem Alle sowie Primar 3–6 und Sek 1–3. Ein globaler Button wählt die Hardware-/Lernziel-Checkboxen aus oder deaktiviert sie; die Level-Radioauswahl bleibt erhalten. Die drei vollständigen Detailbeschreibungen stammen von der Eigentümerin; lateinische Platzhaltertexte sind unverändert aus Figma übernommen. Links heissen Zum Lernpfad und sitzen ausschliesslich auf den vorgesehenen Buttons. Sensoren und Aktoren werden getrennt auf Verfügbarkeit geprüft. Karten sind maximal 330 px breit und proportional kompakter; Lead auf dem aktuellen Figma-Stand. Beispieltexte und vorläufige Voraussetzungen sind intern weiterhin Diskussionsstand; die zusätzlichen visuellen Prototyp-Hinweise wurden auf Wunsch entfernt. Dauer wird über einen nativen Regler von 2 bis 30 Lektionen als maximale Zeit gewählt, Standard/Reset 30 Lektionen. Filterwechsel blenden die Ergebnisliste sanft aus/ein und animieren deren Höhe. Schnelle Wechsel verwenden nur die letzte Auswahl; unveränderte Ergebnisse werden nicht erneut animiert. Reduzierte Bewegung wird respektiert. Die Unterseite enthält keine Fotos und lädt keine privaten Ressourcen. Die Landingpage bleibt unverändert. Main bleibt gesondert freigabepflichtig.

Statisches HTML/CSS/JavaScript, lokale Schriften und Bildressourcen. Netlify verwendet `netlify.toml`, keinen Build-Befehl und das Veröffentlichungsverzeichnis `.`. `.netlify` und lokale Zugangsdaten werden nicht versioniert.

DNS liegt weiterhin bei Hostpoint. ambar.ch und beta.ambar.ch wurden am 16. Dezember 2026 mit gültigen TLS-Zertifikaten und HTTP 200 geprüft; www.ambar.ch leitet sicher zu ambar.ch weiter. Das Medienprojekt ist separat und hat keine Git-Verbindung. Details und Zertifikatsstatus stehen in NETLIFY.md. main wird weiterhin nur nach gesonderter Release-Freigabe aktualisiert.

Die neue Projektwoche Schule + Kultur übernimmt 30 Lektionen, 1.–3. Sek und bereitgestellte Hardware aus Figma. Das Lernziel ist noch Lorem Ipsum: Bei spezifischen Lernzielfiltern wird diese Karte nicht als bestätigter Treffer ausgegeben, bei Auswahl aller Ziele erscheint sie. Der Figma-Link Zum Angebot zeigt auf https://www.schuleundkultur.zh.ch/. Navigation und Kopfleiste sind auf Wunsch entfernt; Titel/Lead/Filter bleiben zentriert.

Der globale Auswahl-Button steht zentriert unter dem Lead. Karten stehen näher an den Filtern. Ausstattungsänderungen sind Teil des Animationsschlüssels, damit Grün/Pink auch bei unveränderter Trefferzahl aktualisiert wird. Details nennen die konkret fehlende Ausstattung. Kaufen bei der kinetischen Klanginstallation öffnet https://www.bischoff-ag.ch/cms/de/ in einem neuen Tab; es wird keine Bestellung ausgelöst.

Figma-Stand ohne Navigation: Titel Mit fertigen Lernpfaden einsteigen, Überzeile Lernpfad-Kiosk, neuer Lead. Neue Ausstattungsfilter Solenoid, USB-Hub und 3.5mm Klinke; Lernziele Sensoren/Aktoren getrennt. Die kinetische Installation benötigt keine Sensoren und ist dem Aktoren-Lernziel zugeordnet. Die zuvor nicht verlinkten Beispielkarten übernehmen nun die in Figma hinterlegte Adresse ?id=ambarstart.

## Landingpage-Handover mit animierter SVG

Der bereinigte Übergabe-Frame 4765:20691 wurde gezielt anhand der vom Plugin exportierten Metadaten erkannt: private-001 ist ein Bildplatzhalter. Andere Bereiche der Originaldatei wurden nicht geöffnet. Drei Navigationsbuttons springen zu den Werkzeugen. Aktualisierte öffentliche Grafiken und Bilder stammen aus dieser Übergabe.

Das animierte Soundbox-Keyvisual wird von `https://media.ambar.ch/private/Soundbox_Keyvisual_animiert.svg` eingebunden. Die Eigentümerin stellt die Datei selbst bereit. Sie wurde nicht geöffnet, geprüft, kopiert oder in Git aufgenommen. Ein SVG-Object erhält seine data-Adresse erst ausserhalb von `?review=1`, damit auch skriptbasierte SVG-Exporte animieren können. Die umgebende Verlinkung öffnet weiterhin die Soundbox. Bei fehlender oder vom Medienserver blockierter Datei bleibt der blaue Bereich mit dem Platzhalter sichtbar; die Eigentümerin prüft die Animation selbst.

Deployment erfolgt inzwischen über `.github/workflows/forge.yml`: develop löst ausschliesslich den Forge-Beta-Hook aus, main den Live-Hook. Main bleibt ausdrücklich freigabepflichtig. Die Netlify-Angaben weiter oben sind historisch.
