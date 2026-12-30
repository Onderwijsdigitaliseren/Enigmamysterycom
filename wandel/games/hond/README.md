# Eenendertig minuten (`hw`)

Heette tot 30 dec 2026 "De hond kwam alleen thuis" (hond: Woef). Kellie vond het te kinderachtig: nieuwe titel, de hond heet Mos (ook in het Engels), soberder tekst, petrolkleuren, geen pootjes, dossier in plaats van prikbord. De map heet nog `hond`, het id blijft `hw`.

Mysteriewandeling met veel punten en weinig puzzels (29 dec 2026). NL en EN (Thirty-One Minutes). Live op enigmamystery.com sinds 29 dec 2026, bij de klassieke wandelingen.

- Shells: `nl/eenendertig-minuten.html` en `thirty-one-minutes.html` (de oude adressen `nl/de-hond-kwam-alleen-thuis.html` en `the-dog-came-home-alone.html` sturen door) . De taalknop wisselt via `D.ALT`. Niet in `shared/catalog.js` en niet op de wandelingenpagina.
- `data-nl.js` / `data-en.js`: alle tekst, zelfde sleutels. In het Engels blijft de setting Nederlands (namen, nr. 17). `ART` = tekst die op een beeld staat. `ST` = de veertien stops in vaste volgorde (log, scène, aanwijzing, getuige met twee vragen, denkvraag, prikbordregel, notities per persoon).
- `game.js`: verloop op de wandelmotor (`shared/walk.js`, `move.js`, `steps.js`). Per stop bladzijden: stop → aanwijzing → getuige → denkvraag → prikbord.
- `game.css`: basis uit `games/spellenmaker/game.css`, eigen kleuren en onderdelen onderaan.
- Standen: Buiten (gps), Binnen (stappen: sensor of vast tempo, de workout), Op de bank (tikken), proefronde (eerste drie stops).
- Afstand: Compact (R 300, ± 2 km) of Ruim (R 450, ± 3 km). Dertien plekken uit de buurt (minstens 90 m uit elkaar), stop 14 "Thuis" ligt bij het startpunt.
- Beelden in `img/` (zie `ARTWORK.md`). Lijst, handtekeningen en het blaadje tekent de pagina zelf (`art()` in game.js).
- Test: `HW.goto()` zet je op de volgende stop, `HW.skip()` slaat een keuze over; in het menu "Test: spring naar de stop". Met `?live` gedraagt de testsite zich als live.
- Opslag: `ss_game_hw_<taal>`, `ss_ways_hw_<taal>`, `ss_hw_where`, `ss_hw_r`.
- Toegang: catalogus-id `hw`, `access:"trial"`. Gratis tot `CFG.gratis.hw` in `shared/platform.js` (5 jan 2027 23:59), daarna teamticket € 9,95. Ticketcode staat als hash in `codes.json`; de koopknop verschijnt zodra `CFG.team.url.hw` een Ko-fi-link heeft. Het label op de kaart van de wandelingenpagina ("gratis t/m 5 jan") is vaste tekst en moet daarna met de hand weg.
