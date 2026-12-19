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
- Framstegen sparas i `localStorage` under nyckeln `ackordjakten2`. Behåll nyckeln och formatet, eller konvertera gammal data, så att ingen tappar sina framsteg.
- Sidan finns även som artifact på claude.ai, där den kan spara i användarens konto via `window.claude`. Koden faller tillbaka på `localStorage` när det saknas, som på GitHub Pages.
