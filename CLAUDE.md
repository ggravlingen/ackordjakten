# Ackordjakten

Ett gehörsträningsspel i en enda fil: `index.html` (HTML, CSS och JavaScript utan byggsteg).

## Arbetsflöde

- Pusha aldrig direkt till `main`. Gör varje ändring på en egen branch och öppna en pull request.
- När en PR mergas till `main` publicerar `.github/workflows/deploy.yml` sidan automatiskt på GitHub Pages: https://ggravlingen.github.io/ackordjakten/
- Bara `index.html` och mappen `piano/` publiceras.
- Versionsnumret har formatet `yyyy.m.v`: år, månad och löpnummer för ändringar i `main` den månaden. Deploy-flödet räknar fram det och byter ut `__VERSION__` och `__UPDATED__` i `index.html`. Ändra inte de platshållarna för hand.

## Om koden

- Gränssnittet är på svenska.
- Ljudet är pianoinspelningar i `piano/` (Salamander Grand Piano, CC BY 3.0, krediteras i README och under Inställningar i appen). Använd bara pianoljud. Om filerna inte laddas faller koden tillbaka på ett enkelt syntetiskt ljud.
- Framstegen sparas i `localStorage` under nyckeln `ackordjakten2`. Behåll nyckeln och formatet, eller konvertera gammal data, så att ingen tappar sina framsteg. Lektion 1 har fyra svårighetssteg som sparas som `stars['durmoll:0']` till `stars['durmoll:3']`; `stars.durmoll` är lektionens stjärnor och följer steg 4.
- Appen finns bara på GitHub Pages. Det finns ingen server eller inloggning, så allt sparas lokalt i webbläsaren.
