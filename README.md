# MultiStream Viewer

Windows-Desktop-App für bis zu 9 Twitch- und YouTube-Streams mit unabhängig ein- und ausblendbaren Chats.

## Windows-Installer erstellen

1. **Node.js LTS** von https://nodejs.org installieren.
2. ZIP-Datei vollständig entpacken.
3. Im Ordner `multistream-viewer` **`build-installer.bat`** doppelklicken.
4. Warten, bis der Vorgang abgeschlossen ist. Der Installer liegt danach im Ordner `dist`.
5. `MultiStream-Viewer-Setup-1.0.0.exe` starten und installieren.

Alternativ in einer Eingabeaufforderung im Projektordner:
```bat
npm install
npm run dist
```

## Funktionen
- Bis zu 9 Streams gleichzeitig
- Twitch-Kanäle und YouTube-Video-/Live-URLs
- Raster: Einzelansicht, 2 × 2 und 3 × 3
- Chat pro Stream unabhängig ein-/ausblenden
- Streamliste, Chat-Zustand und Layout lokal speichern
- Desktop- und Startmenü-Verknüpfung durch den Installer

## Plattformhinweise
- Twitch verlangt beim Einbetten einen gültigen `parent`-Parameter. Die App verwendet dafür `localhost`.
- YouTube-Einbettungen und Live-Chats können durch Altersbeschränkungen, Mitglieder-/Privatstatus, regionale Einstellungen oder den Kanalinhaber blockiert sein.
- Autoplay und Ton können durch Plattformrichtlinien eingeschränkt sein. Gegebenenfalls muss die Wiedergabe im jeweiligen Player gestartet werden.
- Mehrere HD-Streams benötigen entsprechend CPU-, GPU- und Netzwerkressourcen.
- Für die Wiedergabe ist eine Internetverbindung erforderlich.

**Hinweis:** Der Windows-Installer muss auf einem Windows-PC gebaut werden. Die Datei `build-installer.bat` erledigt Installation der Abhängigkeiten und den Build automatisch.


## Version 1.2.0 – Twitch-Chat-Leiste

Bei Twitch-Kacheln gibt es jetzt die Schaltfläche **„Top-Leiste ausblenden“**.
Sie verschiebt den eingebetteten Chat um 70 Pixel nach oben, damit die obere
Twitch-Leiste (z. B. Top-Fans/Leaderboard) außerhalb des sichtbaren Bereichs liegt.
Der Schalterzustand wird lokal gespeichert. Das ist ein visueller Zuschnitt des
Twitch-Embeds; Twitch kann sein Layout ändern, sodass die Höhe ggf. angepasst
werden muss. Die Funktion blendet nicht einzelne Twitch-Elemente über eine
offizielle Twitch-API aus.


## Version 1.2.1

Der experimentelle Twitch-Chat-Zuschnitt wurde von 70 auf 140 Pixel erhöht. Das ist weiterhin ein visueller Zuschnitt des gesamten eingebetteten Chats und kann je nach Twitch-Layout Inhalte am oberen Rand abschneiden.


## Version 1.3.0 – Twitch-Popout-Chat-Test

Der frühere 140-Pixel-Zuschnitt wurde entfernt. Twitch-Kacheln besitzen jetzt
einen Schalter **„Popout-Chat testen“**, der zwischen dem offiziellen Twitch
Chat-Embed und der Twitch-Popout-Chat-URL wechselt. Der Schalterzustand wird
lokal gespeichert. Twitch dokumentiert die Embed-URL offiziell; die Popout-URL
ist eine alternative, nicht offiziell als iframe-Einbettung dokumentierte
Variante. Sie kann von Twitch im iframe blockiert werden. Falls sie nicht lädt,
mit **„Eingebetteten Chat nutzen“** zurückschalten.


## Version 1.4.0 – Größerer Chat

- Chat-Bereich von 260 auf 400 Pixel erhöht, damit mehr Nachrichten gleichzeitig
  sichtbar sind.
- Experimentellen Popout-Chat-Schalter entfernt; Twitch nutzt wieder den
  offiziellen eingebetteten Chat.
- Chat ein-/ausblenden bleibt unverändert.


## Version 1.5.0 – Integrierte Updates

Die App verwendet `electron-updater` und GitHub Releases. In der Kopfzeile
gibt es **„Updates prüfen“**. Wenn ein Update gefunden wird, lädt es automatisch
im Hintergrund. Nach Abschluss erscheint **„Jetzt aktualisieren“**; ein Klick
beendet die App, installiert die heruntergeladene Version und startet sie neu.

### Einmalige GitHub-Einrichtung (vor dem ersten Release)

1. Auf GitHub ein öffentliches Repository namens `MultiStream-Viewer` anlegen.
2. In `package.json` unter `build.publish` GitHub-Repository `https://github.com/munse1983-design/MultiStream-Viewer` verwenden.
3. Version erhöhen, z. B. `1.5.0`, `1.5.1`, `1.6.0`.
4. Auf einem Windows-PC `npm install` ausführen und anschließend
   `npm run dist` erstellt zunächst nur den lokalen Installer. Zum Veröffentlichen
   eines Updates `npm run release` ausführen. Dafür benötigt der GitHub-Publisher
   eine Umgebungsvariable `GH_TOKEN` mit einem GitHub Personal Access Token,
   das Releases im Repository erstellen darf.
5. electron-builder veröffentlicht das Setup und die Update-Metadaten (`latest.yml`)
   als GitHub Release. Erst danach kann die installierte App Updates finden.

**Wichtig:** Ohne eigenes GitHub-Repository und einmalige Release-Veröffentlichung
ist der Updater noch nicht live. Für normale Nutzer muss das Repository öffentlich
sein. Das Token niemals in den Quellcode oder die ZIP-Datei schreiben.
