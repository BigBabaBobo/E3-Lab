# E3 LAB

Eine Groovebox im Browser, angelehnt an die Korg Electribe 2: bedruckte Frontplatte, Gummi-Pads, Tasten mit LED-Balken, Pixel-Display und Glyph-Punkte. Mit 409 Oszillator-Typen, Sequencer, Sampler (mehrere Dateien laden und remixen), Aufnahme und WAV-Export. Alle Sounds werden im Browser erzeugt, es werden keine Daten hochgeladen.

Nur für den privaten Gebrauch. Nicht von Korg, kein offizielles Produkt.

## Starten

- Direkt: `index.html` im Browser öffnen.
- Oder lokal: `python3 -m http.server` im Ordner, dann `http://localhost:8000` öffnen.
- Für Freunde: GitHub Pages einschalten (Settings, Pages, Branch `main`, Ordner `/ (root)`). Danach ist die App unter `https://DEINNAME.github.io/REPONAME/` erreichbar.

Am besten im Querformat auf Tablet oder Computer. Auf dem iPhone muss der Stumm-Schalter aus sein.

## Aufbau wie die Electribe 2

- **Oscillator:** 409 Typen in den Kategorien der Electribe 2: Kick (56), Snare (58), Clap (16), HiHat (42), Cymbal (14), Tom (16), Perc (55), Voice (16), Synth FX (18), Synth Hit (18), Inst Hit (16), Synth (55), Instrument (28) und Audio In (Sample). Der große Oscillator-Regler wählt den Typ, die Pads zeigen dabei die Typen, mit Seite blätterst du. Pitch und Edit stehen darunter.
- **Filter:** Cutoff, Reso, EG Int und LPF, HPF, BPF.
- **Modulation:** LFO Wave, Depth und Speed (LFO auf dem Filter).
- **Amp:** Level, Pan, Attack, Decay und Amp EG.
- **Insert Fx:** Drive und Edit mit IFX On und MFX Send. Der Drive-Taster schaltet zwischen Drive, Crush und Fold.
- **Part-Tasten:** `< Part`, `Part >`, Part Mute (Pads schalten Parts stumm), Part Erase.
- **Pad-Modi:** Trigger, Sequencer (zweimal drücken für Step Edit), Keyboard (mit Skala und Key), Chord (Akkorde aus der Skala), Step Jump, Pattern Set.
- **Seiten 1 bis 4:** je 16 Schritte, also bis zu 64 Schritte. Mit Länge legst du den letzten Schritt fest. Im Pattern Set wählen die Seiten die Pattern-Gruppen (44 Patterns).
- **Motion Sequence:** Record drücken, abspielen und an den Reglern von Filter, Modulation, Amp und Insert Fx drehen. Die Bewegung wird pro Schritt aufgenommen. Part Erase löscht sie mit.
- **Record:** nimmt gespielte Pads live in den laufenden Takt auf.
- **Value-Regler (Pattern), < und >:** Pattern wählen. Läuft das Pattern, schalten die Pads im Pattern Set erst am Ende des Takts um.
- **Master Fx:** Typ, Time, Depth und Level. MFX Send pro Part schickt Signal in den Master-Effekt.
- **Kickroll (Touch-Pad links unten):** Pad gedrückt halten rollt die Kick von Part 1. Roll Hold hält den Roll.
- **Tap, Write (speichert Patterns im Browser), Meter (Pegel auf den Glyph-Punkten), Beat.**

## Sampler

1. **Dateien laden:** Mehrere Dateien auf einmal sind möglich (MP3, WAV, OGG, FLAC, M4A/AAC, Opus, WebM, AIFF und Tonspur von MP4/MOV, was dein Browser dekodieren kann).
2. **Tempo wird automatisch erkannt**, mit ½ und ×2 korrigierst du es, Tempo = Song übernimmt es als Projekt-Tempo.
3. **Sample → Part:** Part wählen, Datei in der Bibliothek wählen, Taste drücken. Der Part spielt dann die Datei als Oszillator „Audio In“, im Modus Keyboard als 16 Chops.
4. **Ganzer Song** stellt den Song scharf und startet ihn erst mit Play auf Schritt 1.

## Aufnahme und Export

- **● Aufnahme** nimmt den kompletten Ausgang auf, **Export Loop (WAV)** rendert das Pattern für die eingestellten Takte. Downloads funktionieren auf GitHub Pages, nicht im Vorschaufenster der Claude-App.

## Noch nicht von der Electribe 2 drin

Gate Arp und Touch Scale auf dem Touch-Pad, Master-Fx-Steuerung per Touch-Pad, 72 Modulationstypen, 38 Insert-Effekte, 32 Master-Effekte, 35 Skalen und 25 Groove-Typen, Pattern Chain, Shift-Menü.

## Dateien

- `index.html`: Aufbau der Seite
- `style.css`: Aussehen
- `app.js`: Klangerzeugung, Sequencer, Sampler, Aufnahme, Bedienung
