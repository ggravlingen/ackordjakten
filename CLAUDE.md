# Ackordjakten

Ett gehörsträningsspel där hela appen ligger i `index.html` (HTML, CSS och JavaScript utan byggsteg). `manifest.webmanifest`, `sw.js` och `icons/` gör att den går att installera och fungerar offline.

## Arbetsflöde

- Pusha aldrig direkt till `main`. Gör varje ändring på en egen branch och öppna en pull request.
- När en PR mergas till `main` publicerar `.github/workflows/deploy.yml` sidan automatiskt på GitHub Pages: https://ggravlingen.github.io/ackordjakten/
- Bara `index.html`, `manifest.webmanifest`, `sw.js` och mapparna `piano/` och `icons/` publiceras.
- Appen går att installera på hemskärmen och fungerar offline. `sw.js` sparar sidan, ikonerna och pianoljuden i webbläsaren: sidan hämtas från nätet först, allt annat från cachen. Byter du eller lägger till pianofiler eller ikoner, ändra listan i `sw.js` och höj `CACHE`-numret.
- Versionsnumret har formatet `yyyy.m.v`: år, månad och löpnummer för ändringar i `main` den månaden. Deploy-flödet räknar fram det och byter ut `__VERSION__` och `__UPDATED__` i `index.html`. Ändra inte de platshållarna för hand.

## Om koden

- Gränssnittet är på svenska.
- Ljudet är pianoinspelningar i `piano/` (Salamander Grand Piano, CC BY 3.0, krediteras i README och under Inställningar i appen). Använd bara pianoljud. Om filerna inte laddas faller koden tillbaka på ett enkelt syntetiskt ljud.
- Framstegen sparas i `localStorage` under nyckeln `ackordjakten2`. Behåll nyckeln och formatet, eller konvertera gammal data, så att ingen tappar sina framsteg. Lektioner med svårighetssteg (lektion 1 har fyra, lektion 3–5 tre) sparar stjärnor per steg som `stars['<id>:<steg>']`, till exempel `stars['durmoll:0']`. Lektionens egna stjärnor (`stars.durmoll`) följer sista steget, och man behöver klara alla steg för att låsa upp nästa lektion. Den som redan har stjärnor på en lektion har alla dess steg upplåsta.
- Adressen speglar vyn (`#hem`, `#lar`, `#lar/2`, `#ova`, `#framsteg`) med `history.pushState`, så att bakåtknappen fungerar i appen.
- Appen finns bara på GitHub Pages. Det finns ingen server eller inloggning, så allt sparas lokalt i webbläsaren.
