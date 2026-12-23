# Spelletjes

Een verzameling leerspelletjes voor jonge kinderen, in het Nederlands, met ingesproken teksten.
Het is een gewone website zonder server of database: alleen HTML, JavaScript en geluidsfragmenten.

## Wat erin zit

| Spel | Bestand | Wat |
|---|---|---|
| Startscherm en Kleuren | `index.html` | kies wie er speelt; kleuren en tinten, verf mengen, kleurenwiel, raden, verzamelen, Stop! |
| Kleurplaat | `kleurplaat.html` | digitale kleurplaten met de kleuren uit het kleurenspel |
| Gekke Sommen | `sommen.html` | optellen, aftrekken, wat komt erna, met monsters. Gevorderd: tafels, plus en min tot 100, eerlijk delen, grote sprongen |
| Leren lezen | `lezen.html` | beginletters, woorden zoeken, woorden lezen. Gevorderd: lange woorden, welk woord past, klopt het, spelling (ei/ij, au/ou, d/t) |
| Klok kijken | `klok.html` | hele uren, halve uren en kwartieren met Sjaak de schildpad en Chiel de cheetah. Gevorderd: per 5 minuten, digitale klok, hoe laat is het straks |
| Koken | `koken.html` | wat koken we vandaag? (een gast bestelt, boodschappen pakken, stappen op volgorde, roeren en snijden; tien gerechten), warm of koud, let op de pan, afwassen, lekkers versieren |
| Vreemde Vogels | `vogels.html` | memory, rijtjes, wat is er weg, wie hoort er niet bij, zeg mij na. Gevorderd: vogel-sudoku en zwaardere versies van elk spel |
| Natuur | `natuur.html` | de tuin van Egel Eef: maak een tuin voor dieren, wie woont waar, het jaar rond, groeien, buiten speuren (speurkaart per maand), zoek het! Gevorderd: wie eet wie, wie is het |
| Gevoel | `gevoel.html` | doe-alsof-kaarten met gevoelens (Jan zegt het, of speel een geheime kaart en laat de anderen raden) Stopdans (muziek aan: gek dansen, muziek uit: bevriezen) en Doe mee: zes willekeurige beweeg- en kinderyoga-oefeningen met de vriendjes, altijd afgesloten met ademen bij de wolk |
| Ruimte | `ruimte.html` | het ruimteschip van robot Bliep: raket-race, dag of nacht, maan op volgorde, waarom verandert de maan, planeten-puzzel. Gevorderd: de tijdlijn van alles, springen op planeten, hoe ver is het |
| Monsterland | `avontuur.html` | loop met de pijltjes over een grote wereldkaart, door tien streken (dorp, kabouterbos, eenhoornwei, eiland, heksenmoeras, toverbergen, elfentuin, spokenheuvel, dinodal, drakenland). In elk van de 43 ingerichte huisjes zit een raadsel; opgelost, dan gaat het lampje aan. Drie lampjes in een streek openen de weg naar de volgende, waar het moeilijker is; in de elfentuin, op de spokenheuvel en in het dinodal zijn dat er vier van de vijf. Daar zijn het vooral vingerspelletjes: sterren en bloemen verbinden, een spiegelbeeld kleuren, alles in één streep, zoeken met een zaklamp, touwen volgen, een doolhof in het donker, een ei over het pad schuiven, stenen opzij schuiven en een schuifpuzzel. Wie de ijsmuur al open had, kan nog steeds naar Drakenland. Met meer spelers loop je om de beurt: na elk opgelost huisje loopt het monster van de volgende voorop. Aan het eind vlieg je op de draak. De bewoners die buiten rondlopen zeggen iets grappigs als je ze tegenkomt. De reis wordt per groepje spelers onthouden |

In Sommen, Lezen, Klok kijken, Vreemde Vogels, Koken, Natuur, Ruimte en Monsterland kies je in het menu **🐣 Beginner** of **🦉 Gevorderd** (ongeveer groep 5). Die keuze wordt per spel onthouden.

Gedeeld door alle pagina's:

- `spelers.js`: wie er speelt. Op zolder van het huis (het startscherm) staat wie er nu speelt. Tik erop en vink aan wie er meedoet (1 tot 4 tegelijk). In datzelfde venster voeg je spelers toe met **＋** (naam en dier) en haal je ze weg via **Speler weghalen**. De namen staan alleen op het toestel zelf, niet in de code.

- `audio/`: alle ingesproken zinnen als losse mp3, per spel een map. Elk spel heeft bovenin een lijst `CLIPS` die een sleutel (bijvoorbeeld `w|plus`) koppelt aan een bestand.
- `clips-nl.js`: die lijst voor het startscherm, het kleurenspel en de kleurplaat
- `ouders.js`: de speeltijd-timer voor ouders (het klokje in het wolkje rechtsboven op het startscherm, code `9999`)
- `voortgang.js`: onthoudt per kind welke sommen en woorden nog lastig zijn, zodat die af en toe stil terugkomen (geen punten of meldingen)
- `sw.js`: zorgt dat de spellen ook zonder internet werken, nadat de site één keer online is geopend. De stem wordt per spel bewaard: open elk spel één keer met internet (en laat het even openstaan), dan praat het daarna ook offline
- `manifest.webmanifest`, `icon-192.png`, `icon-512.png`: zodat je de site als app op het beginscherm van een telefoon of tablet kunt zetten

## Online zetten met GitHub Pages

1. Maak op GitHub een nieuwe repository, bijvoorbeeld `spelletjes`.
2. Upload alle bestanden uit deze map naar de hoofdmap van de repository (via **Add file > Upload files**, of met `git push`). Neem ook het verborgen bestand `.nojekyll` mee.
3. Ga naar **Settings > Pages**. Kies bij **Source** voor **Deploy from a branch**, kies de branch `main` en de map `/ (root)`, en klik op **Save**.
4. Na een minuutje staat de site op `https://<jouw-gebruikersnaam>.github.io/spelletjes/`.

Op een iPad of telefoon: open die link in Safari of Chrome en kies **Zet op beginscherm**. Dan opent hij als een losse app, zonder adresbalk.

## Lokaal spelen

Dubbelklik op `index.html`. Alles werkt dan zonder internet, alleen het lettertype valt terug op een standaardletter.

## Goed om te weten

- Op een gratis GitHub-account moet de repository **openbaar** zijn voor GitHub Pages. Iedereen kan de site en de code dan zien, dus ook de ouderscode. Namen van spelers staan niet in de code: die worden alleen in de browser van het toestel bewaard.
- De ouderscode is een drempel voor kinderen, geen echte beveiliging.
- Spelers, speeltijd en kleurplaten worden alleen op het toestel zelf bewaard (in de browser). Op een ander toestel voeg je de spelers opnieuw toe.
- De stem is Jan van ElevenLabs ("Jan - Gentle Children's Storyteller", stem-id `dSPqR7aIUDP4AvcVHLlr`, model `eleven_v3`, Nederlands).
- De wezens in Monsterland zijn ook Jan, met een andere toonhoogte: monster 1,27, kabouter 1,33, eenhoorn 1,2, zeemeermin 1,24, heks 1,16, tovenaar 0,93, octopus 0,87, draak 0,8, elf 1,37, spook 1,08 (met een beetje trilling en galm) en dino 0,76. In de huisjes begroet de bewoner je met die stem en reageert die ook zo (`h|...` en `w|soort|...` in `avontuur.html`); de opdracht, het raadsel en de tips leest Jan met zijn gewone stem voor.

## Bronbestanden

In `bron/` staan de teksten van de grotere spellen (`*_teksten.json`) als naslag. De HTML-bestanden zelf zijn de bron; er is geen bouwstap meer.

Een stemfragment vervangen of toevoegen:

```
python3 bron/zet_clip.py sommen.html "w|plus" nieuw.mp3
```

Het bestand krijgt een naam die van de inhoud afhangt, dus telefoons met een oude versie halen het nieuwe fragment vanzelf op. `python3 bron/zet_clip.py --opruimen` verwijdert mp3's die nergens meer gebruikt worden.

Neem je meer zinnen in één keer op, knip dan op de stilte in het geluid zelf. De woordtijden die ElevenLabs meelevert beginnen tot een halve seconde te laat; wie daarop knipt, verliest het eerste woord ("Een rups" werd zo "rups").
