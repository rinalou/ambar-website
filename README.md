# Ambar · Coming soon

Kleine statische Platzhalterseite nach dem bereinigten Figma-Frame `4:273`. Die ausführliche Landingpage bleibt separat unter «Landingpage – Handover» erhalten.

## Lokal ansehen

`index.html` direkt im Browser öffnen. Kein Server und keine Installation nötig.

## Auf GitHub und Netlify verwenden

1. Den Inhalt dieses Ordners ins neue Repository hochladen, sodass `index.html` direkt auf der obersten Ebene liegt. Nicht den gesamten AMBAR-Arbeitsordner hochladen.
2. Den Ordner `assets` samt Unterordnern mit hochladen. Die Seite verwendet die Original-Bildmarke und die lokal gespeicherte Space-Grotesk-Schrift.
3. In Netlify das Repository verbinden und Branch `main` auswählen. Kein Build-Befehl. Das Veröffentlichungsverzeichnis ist `.` und bereits in `netlify.toml` hinterlegt.
4. Erst die Netlify-Adresse prüfen; anschliessend `ambar.ch` in der Domainverwaltung verbinden und die angezeigten DNS-Einträge bei Hostpoint setzen.

Der Ordner enthält keine Fotos, privaten Originalbilder oder Figma-Ausschnittdaten. Kein JavaScript, Tracking, externe Schriftdienste oder andere externe Laufzeitabhängigkeiten. Weisses Favicon entsprechend dem zuletzt vereinbarten Stand. Seitentitel: «Ambar: Sound, Code, Kreativität».

Die Dateien wurden statisch auf Struktur und lokale Verweise geprüft. Das lokale Git-Repository ist mit `https://github.com/rinalou/ambar-website` verbunden. Wir arbeiten lokal auf `develop` und pushen Änderungen auf diesen Branch. Netlify soll dafür eine separate Branch-Vorschau bereitstellen. `main` ist ausschliesslich Produktion: Änderungen werden nur nach ausdrücklicher Freigabe der Eigentümerin für den jeweiligen Release dorthin übernommen. Der Assistent übernimmt die weiteren Commits sowie die Einrichtung von GitHub und Netlify. DNS-Änderungen bei Hostpoint nimmt die Eigentümerin selbst vor. Die Netlify-Einrichtung steht noch aus.
