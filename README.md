# Ambar · Coming soon

Kleine statische Platzhalterseite nach dem bereinigten Figma-Frame `4:273`. Die ausführliche Landingpage bleibt separat unter «Landingpage – Handover» erhalten.

## Lokal ansehen

`index.html` direkt im Browser öffnen. Kein Server und keine Installation nötig.

## Auf GitHub und Netlify verwenden

1. Den Inhalt dieses Ordners ins neue Repository hochladen, sodass `index.html` direkt auf der obersten Ebene liegt. Nicht den gesamten AMBAR-Arbeitsordner hochladen.
2. Den Ordner `assets` samt Unterordnern mit hochladen. Die Seite verwendet die Original-Bildmarke und die lokal gespeicherte Space-Grotesk-Schrift.
3. In Netlify das Repository verbinden und Branch `main` auswählen. Kein Build-Befehl. Das Veröffentlichungsverzeichnis ist `.` und bereits in `netlify.toml` hinterlegt.
4. Die Netlify-Vorschau ist eingerichtet: https://develop--ambar-website.netlify.app (aktuell nur nach Anmeldung als Eigentümerin). DNS und öffentlicher Launch folgen später nach Freigabe.

Der Ordner enthält keine Fotos, privaten Originalbilder oder Figma-Ausschnittdaten. Kein JavaScript, Tracking, externe Schriftdienste oder andere externe Laufzeitabhängigkeiten. Weisses Favicon entsprechend dem zuletzt vereinbarten Stand. Seitentitel: «Ambar: Sound, Code, Kreativität».

Die Dateien wurden statisch auf Struktur und lokale Verweise geprüft. Das lokale Git-Repository ist mit `https://github.com/rinalou/ambar-website` verbunden. Wir arbeiten lokal auf `develop` und pushen Änderungen auf diesen Branch; Netlify stellt dafür eine separate Branch-Vorschau bereit. `main` ist ausschliesslich Produktion: Änderungen werden nur nach ausdrücklicher Freigabe der Eigentümerin für den jeweiligen Release dorthin übernommen. Der lokale Pre-Push-Hook blockiert main standardmässig. Der Assistent übernimmt die weiteren Commits und die Netlify-Verwaltung. DNS-Änderungen bei Hostpoint nimmt die Eigentümerin selbst vor, sobald alles bereit ist. Details stehen in NETLIFY.md.
