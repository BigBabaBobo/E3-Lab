# E2 LAB

Eine Groovebox im Browser, angelehnt an die Korg Electribe 2. Für Tekk und HipHop, mit Sampler (MP3 und WAV laden, in 16 Chops schneiden, remixen). Alle Sounds werden im Browser erzeugt, es werden keine Daten hochgeladen.

Nur für den privaten Gebrauch. Nicht von Korg, kein offizielles Produkt.

## Starten

- Direkt: `index.html` im Browser öffnen.
- Oder lokal: `python3 -m http.server` im Ordner, dann `http://localhost:8000` öffnen.
- Für Freunde: GitHub Pages einschalten (Settings, Pages, Branch `main`, Ordner `/ (root)`). Danach ist die App unter `https://DEINNAME.github.io/REPONAME/` erreichbar.

Am besten im Querformat auf Tablet oder Computer. Auf dem iPhone muss der Stumm-Schalter aus sein.

## Bedienung

- **Pads (16):** Die Bedeutung hängt vom Modus ab.
  - Trigger: Part wählen und anspielen.
  - Sequencer: Schritte des gewählten Parts setzen.
  - Keyboard: Töne spielen, mit Chord als Akkord. Bei Part 15 (Sample) spielen die Pads Chops.
  - Step Jump: zu einem Schritt springen.
  - Pattern Set: Pattern wählen. Mit Bank A und B sind es 25 Patterns plus Leer.
  - Sound: Wähle erst im Modus Trigger ein Part, wechsle dann auf Sound und tippe ein Pad. Das Part spielt jetzt diesen Klang, zum Beispiel eine Kick auf Part 8.
  - Mute: Tippe Pads, um Parts stumm zu schalten und wieder zu aktivieren. Gedimmte Pads sind stumm.
- **Regler pro Part (wie in der alten E2 Lab):** Oscillator (wählt aus 26 Klängen), Pitch, Glide (Bass und Acid), Edit (Detune bei Lead, Pad, Supersaw, Hoover), Cutoff, Resonance, EG Int mit LPF, HPF und BPF, LFO Wave, Depth und Speed (LFO auf dem Filter), Level, Pan, Attack, Decay, Drive und Edit (Gain) im Insert Fx, dazu die Tasten IFX On, MFX Send (Part geht ins Delay) und Amp EG (aus = Klang wird gehalten).
- **Klänge (48):** Drums (Kick, Kick 808, Kick Click, Snare, Snare 808, Snare Tekk, Clap, Hats, Rim, Tom, Cowbell, Conga, Shaker, Tambo, Clave, Snap, Crash, Perc, Rimshot), Bässe (Bass, Sub, Acid, Rev Bass, Reese, Wobble), Synths und Instrumente (Stab, Lead, Pluck, Pad, Screech, Supersaw, Hoover, FM Bell, E-Piano, Organ, Strings, Brass, Flute, Marimba, Guitar, Choir, Glock, Kalimba), Effekte (Zap, Riser, Siren) und Sample. Im Modus Sound (oder mit dem Oscillator-Regler, der den Klang beim Drehen vorspielt) wählst du den Klang des Parts. Mit Bank A, B und C blätterst du durch die Pads.
- **Step Edit:** Die Taste Sequencer ein zweites Mal drücken. Dann wählst du mit den Pads einen Schritt und stellst mit den Reglern Pitch, Decay, Cutoff, Level, Pan und Attack nur für diesen einen Schritt ein. Ein Stern im Pad zeigt Schritte mit eigenen Einstellungen. Part Erase löscht sie für den gewählten Schritt.
- **Kit 1 bis 4:** Hard Tekk, Tekno, Boom Bap, 808 Trap.
- **Record:** nimmt gespielte Pads live in den laufenden Takt auf.
- **Motion Rec:** nimmt Reglerbewegungen pro Schritt auf, solange die Wiedergabe läuft. Motion löschen entfernt sie für das gewählte Part.
- **Master Fx:** Das Pad steuert Filter (x) und Delay (y). MFX Hold hält die Position.
- **Tap:** Tempo antippen.

## Sampler

1. Song laden (MP3 oder WAV).
2. Optional das Tempo des Songs bei Song-BPM eintragen. Dann wird ein Takt in 16 Chops geteilt und an dein Tempo angepasst. Ohne Angabe wird der ganze Song in 16 Teile geschnitten.
3. Part 15 (Sample) wählen. Im Modus Keyboard spielst du die Chops, im Modus Sequencer setzt du sie in den Beat.

Pattern-Änderungen bleiben nur erhalten, solange die Seite geöffnet ist.

## Dateien

- `index.html`: Aufbau der Seite
- `style.css`: Aussehen
- `app.js`: Klangerzeugung, Sequencer, Sampler, Bedienung
