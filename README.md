# Ambar · Website

Ein aktives Repository für die Ambar-Projektwebsite: **Code → ambar-website**.

## Branches und Vorschauen

| Branch | Inhalt | Netlify |
| --- | --- | --- |
| `main` | Bestehende Coming-soon-Seite | https://ambar-website.netlify.app/ |
| `develop` | Landingpage aus «Landingpage – Handover», Grundlage für die weitere Website | https://develop--ambar-website.netlify.app/ |

Wir arbeiten lokal auf `develop`. Nach einer Änderung prüft der Assistent den betroffenen Bereich, erstellt einen Commit und pusht auf `develop`. Netlify aktualisiert daraus automatisch die Branch-Vorschau. Beide Netlify-Adressen sind seit der ausdrücklichen Freigabe am 15. Dezember 2026 öffentlich und ohne Anmeldung erreichbar.

**`main` wird nur nach ausdrücklicher Zustimmung für den jeweiligen Release aktualisiert.** Der lokale Pre-Push-Hook blockiert main standardmässig. Der Produktionsbranch und sein bestehender Coming-soon-Stand werden bei der Zusammenführung nicht verändert.

Der lokale Ordner zeigt jeweils den ausgecheckten Branch, standardmässig `develop`. Ein Wechsel zu `main` zeigt im selben Ordner die Coming-soon-Dateien. Die bisherigen Ordner «Coming-soon», «Landingpage – Handover» und «Trash» bleiben als separate Stände erhalten; sie werden erst in einem späteren, ausdrücklich angeforderten Schritt aufgeräumt. Das aktive Git-Repository liegt ausschliesslich hier.

## Lokal ansehen

`index.html` im eigenen Browser öffnen. Kein Build und keine Installation nötig. Lokale Änderungen können vor dem Push geprüft werden. Ein Vorschauserver wird nur auf ausdrücklichen Wunsch gestartet.

Die Landingpage übernimmt den aktuellen Stand aus «Landingpage – Handover», einschliesslich späterem Fade-in, grösseren mobilen Team-Porträts, weissem Favicon, verlinktem Soundbox-Foto und mobilem privatem Bildfokus von 60 %. Titel: «Ambar: Sound, Code, Kreativität».

## Private Fotos

Die private Originaldatei wurde bei der Zusammenführung weder geöffnet noch kopiert oder hochgeladen. Auf Netlify bleibt der Bildbereich deshalb zunächst ein Platzhalter. Dateiname und Ausschnittwerte sind in `private-image-layout.json` hinterlegt; die Bildposition wird im Code umgesetzt.

Für die eigene lokale Ansicht kann die Eigentümerin das Original selbst unter folgendem Pfad ergänzen:

`assets/private/AMBAR_Erporbung_191126_IMG_4894_c2026_G1.jpg`

Dieser Ordner ist bis auf seine Anleitung von Git ausgeschlossen. Lokales Ergänzen veröffentlicht das Foto daher nicht. Eine spätere Bereitstellung für die Website stimmen wir separat ab; Originalbilder werden nicht automatisch in Commits aufgenommen.

Für jede Durchsicht durch den Assistenten **`?review=1`** an die Seitenadresse anhängen, beispielsweise `https://develop--ambar-website.netlify.app/?review=1`. Dadurch bleiben private Bildpfade inaktiv, auch wenn lokal ein Original vorhanden ist. Nur die Eigentümerin beurteilt Ausschnitte anhand der Originalbilder.

## Hosting

Statisches HTML/CSS/JavaScript, lokale Schriften und Bildressourcen. Netlify verwendet `netlify.toml`, keinen Build-Befehl und das Veröffentlichungsverzeichnis `.`. `.netlify` und lokale Zugangsdaten werden nicht versioniert.

Die Eigentümerin hat die DNS-Einträge bei Hostpoint nach eigener Angabe ergänzt und den öffentlichen Zugriff freigegeben. Netlify wartet noch auf die DNS-Verbindung für ambar.ch; das HTTPS-Zertifikat soll danach automatisch ausgestellt werden. Der Assistent verändert keine DNS-Einträge und aktualisiert main weiterhin nur nach gesonderter Release-Freigabe. Details: NETLIFY.md.
