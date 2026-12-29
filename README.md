# moodboard-video

Website, die aus eigenen Fotos und Videoclips kurze Videos (MP4, ohne Ton) erstellt. Die Stile:

- **Moodboard:** schnelle Schnitte auf farbigem Hintergrund, 9:16
- **Jahresrückblick:** jedes Foto schrumpft in das nächste hinein, mit eigenem Text, 16:9 oder 9:16
- **12-Monate-Raster:** ein Raster füllt sich von Januar bis Dezember
- **Polaroid-Stapel:** Fotos fallen mit weißem Rahmen auf einen Stapel, jedes auf Wunsch mit eigenem Text
- **Filmstreifen:** Fotos laufen als Filmrolle durchs Bild
- **Scrapbook:** Fotos mit Papierrand und Klebeband auf einer Heftseite

**Website:** https://jiens-photobooth.pages.dev/ (Cloudflare Pages, veröffentlicht automatisch den Stand von `main`)

Stil wählen, Fotos und Videos hinzufügen und sortieren, anpassen, Video speichern. Alles läuft im Browser, nichts wird hochgeladen.

Die Seite startet auf Englisch, oben rechts lässt sich Deutsch wählen. Die englischen Texte stehen im HTML, die deutschen in `DE` und den `T(...)`-Aufrufen in `index.html`.

Zum lokalen Ausprobieren `index.html` in einem aktuellen Chrome, Edge oder Safari öffnen.

Erstellt von [@jien.wng](https://www.instagram.com/jien.wng/). Das Video schreibt [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) (MIT-Lizenz, siehe `lib/mp4-muxer.LICENSE`). Videoclips liest [Mediabunny](https://github.com/Vanilagy/mediabunny) (MPL-2.0, siehe `lib/mediabunny.LICENSE`). Die Schriften Gabarito, Outfit, Caveat, Courier Prime und Dancing Script (SIL OFL 1.1) und Permanent Marker (Apache 2.0) liegen in `lib/fonts`.
