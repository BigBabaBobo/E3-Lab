# E3 LAB

Eine Groovebox im Browser, angelehnt an die Korg Electribe 2, im Nothing-Look (Punktraster, Glyph-Leuchtpunkte, Pixel-Display). Für Tekk, HipHop, House und mehr, mit Sampler (mehrere Dateien laden, in 16 Chops schneiden, remixen), Aufnahme und WAV-Export. Alle Sounds werden im Browser erzeugt, es werden keine Daten hochgeladen.

Nur für den privaten Gebrauch. Nicht von Korg, kein offizielles Produkt.

## Starten

- Direkt: `index.html` im Browser öffnen.
- Oder lokal: `python3 -m http.server` im Ordner, dann `http://localhost:8000` öffnen.
- Für Freunde: GitHub Pages einschalten (Settings, Pages, Branch `main`, Ordner `/ (root)`). Danach ist die App unter `https://DEINNAME.github.io/REPONAME/` erreichbar.

Am besten im Querformat auf Tablet oder Computer. Auf dem iPhone muss der Stumm-Schalter aus sein.

## Bedienung

- **Display:** Pixel-Display mit Status, Tempo, Pattern, Part, Kit und der letzten Reglerangabe. Darunter laufen 16 Glyph-Punkte mit dem Step mit.
- **Regler:** Alle Regler haben die gleiche feine Abstimmung (derselbe Weg pro Skalenbereich) und einen größeren Einstellbereich als vorher, zum Beispiel Pitch ±24, Cutoff 40 Hz bis 18 kHz, Decay bis 400, Tempo 40 bis 260. Nur die Auswahl-Regler Oscillator und Pattern drehen sich bewusst langsamer.
- **Pads (16):** Die Bedeutung hängt vom Modus ab.
  - Trigger: Part wählen und anspielen.
  - Sequencer: Schritte des gewählten Parts setzen. Zweimal drücken für Step Edit.
  - Keyboard: Töne spielen, mit Chord als Akkord. Bei einem Sample-Part spielen die Pads Chops.
  - Step Jump: zu einem Schritt springen.
  - Pattern Set: Pattern wählen (44 Patterns in Bank A bis C).
  - Mute: Tippe Pads, um Parts stumm zu schalten und wieder zu aktivieren.
  - Sample: legt die in der Bibliothek gewählte Datei auf den gewählten Part (siehe unten).
- **Oscillator wählt den Klang:** Sobald du am Oscillator-Regler drehst oder ihn antippst, zeigen die Pads die 48 Klänge. Der aktive Klang pulsiert, du kannst auch direkt ein Pad tippen. Mit Bank A, B und C blätterst du. Nach ein paar Sekunden geht es zurück in den vorherigen Modus. Eine eigene Sound-Taste gibt es nicht mehr.
- **Regler pro Part:** Oscillator, Pitch, Glide, Edit, Cutoff, Resonance, EG Int mit LPF, HPF und BPF, LFO Wave, Depth, Speed, Level, Pan, Attack, Decay, Drive und Edit (Gain) im Insert Fx, dazu IFX On, MFX Send (Part geht ins Delay) und Amp EG.
- **Step Edit:** Pitch, Decay, Cutoff, Level, Pan und Attack nur für einen Schritt. Ein Stern im Pad zeigt Schritte mit eigenen Einstellungen. Part Erase löscht sie für den gewählten Schritt.
- **Kit 1 bis 6:** Hard Tekk, Tekno, Boom Bap, 808 Trap, House, Techno.
- **Record:** nimmt gespielte Pads live in den laufenden Takt auf.
- **Motion Rec:** nimmt Reglerbewegungen pro Schritt auf. Motion löschen entfernt sie für das gewählte Part.
- **Kickroll (unten links, früher Master Fx):** Pad gedrückt halten rollt die Kick von Part 1. Die Höhe wählt das Tempo (1/16, 1/32, 1/32 Triole, 1/64), die Breite bestimmt, wie weit die Tonhöhe im Roll ansteigt. Roll Hold hält den Roll nach dem Loslassen.
- **Tap:** Tempo antippen.

## Sound der Patterns

- **Tekk (Hard Tekk, Tekno):** harte, stark verzerrte Kick mit Click und kurzem Tonhöhen-Sweep, weiche Bässe (Dreieck mit Sinus-Sub, tiefer Cutoff, kaum Resonanz) und Sidechain-Ducking: Bässe weichen der Kick aus.
- **House und Techno:** eigene Kits mit rundem Kick, Ducking auf Bass und Pads/Stabs. Patterns: Deep, Classic, Tech, Acid, Progressive, Disco, Afro, UK Garage, Electro House, Techno, Dub Techno, Trance. Dazu Drum and Bass, Breakbeat und Dubstep.

## Sampler

1. **Dateien laden:** Mehrere Dateien auf einmal sind möglich. Unterstützt wird, was dein Browser dekodieren kann, meist MP3, WAV, OGG, FLAC, M4A/AAC, Opus, WebM, AIFF und die Tonspur von MP4/MOV. Alle Dateien landen in der Bibliothek (Chips unter der Taste), mit Klick wählst du eine aus.
2. **Tempo wird automatisch erkannt** und im Feld Song-BPM eingetragen. Liegt die Erkennung auf dem halben oder doppelten Tempo, hilft ½ oder ×2. BPM erkennen wiederholt die Analyse, Tempo = Song setzt dein Projekt-Tempo auf das des Songs. Mit Tempo wird ein Takt in 16 Chops geteilt und an dein Tempo angepasst, die Erkennung richtet den Start auf einen Beat aus. Ohne Tempo wird der ganze Song in 16 Teile geschnitten.
3. **Sample-Taste:** Part wählen, Datei in der Bibliothek wählen, Sample drücken. Der Part spielt jetzt diese Datei (jeder Part kann eine andere haben). Im Modus Keyboard spielst du die Chops, im Modus Sequencer setzt du sie in den Beat.
4. **Ganzer Song:** stellt den Song nur scharf. Er startet erst, wenn du Play drückst, und zwar genau auf Schritt 1. Läuft das Pattern schon, startet er im nächsten Takt. Stop beendet ihn, erneutes Play startet ihn wieder.

## Aufnahme und Export

- **● Aufnahme:** nimmt den kompletten Ausgang (Pattern, Pads, Song, Kickroll) auf. Nochmal drücken beendet die Aufnahme.
- **Export Loop (WAV):** spielt das Pattern ab Schritt 1 für die eingestellten Takte, nimmt es samt Delay-Ausklang auf und stoppt dann von selbst.
- Die Dateien erscheinen als Download-Links (WAV, 16 Bit Stereo). Mit Als Sample legst du eine Aufnahme direkt in die Bibliothek, zum Resamplen.

Pattern-Änderungen bleiben nur erhalten, solange die Seite geöffnet ist. Aufnahmen auch, lade sie vor dem Schließen herunter.

## Dateien

- `index.html`: Aufbau der Seite
- `style.css`: Aussehen (Nothing-Look mit der bisherigen Farbpalette)
- `app.js`: Klangerzeugung, Sequencer, Sampler, BPM-Erkennung, Aufnahme, Bedienung
