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
| Koken | `koken.html` | recepten, warm of koud, let op de pan, afwassen, lekkers versieren |
| Vreemde Vogels | `vogels.html` | memory, rijtjes, wat is er weg, wie hoort er niet bij, zeg mij na. Gevorderd: vogel-sudoku en zwaardere versies van elk spel |

In Sommen, Lezen, Klok kijken en Vreemde Vogels kies je in het menu **🐣 Beginner** of **🦉 Gevorderd** (ongeveer groep 5). Die keuze wordt per spel onthouden.

Gedeeld door alle pagina's:

- `spelers.js`: wie er speelt. Op het startscherm voeg je spelers toe met **＋** (naam en dier), tik je aan wie er meedoet (1 tot 4 tegelijk) en haal je ze weg via **Aanpassen**. De namen staan alleen op het toestel zelf, niet in de code.

- `clips-nl.js`: de ingesproken teksten van het kleurenspel en de kleurplaat (de andere spellen hebben hun geluid in hun eigen bestand)
- `ouders.js`: de speeltijd-timer voor ouders (het klokje rechtsboven op het startscherm, code `9999`)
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
- De stem is een computerstem (Piper, Vlaamse stem). Eigen opnames kunnen later de fragmenten vervangen.
