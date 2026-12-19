# Ackordjakten

Ett gehörsträningsspel i en enda fil: `index.html` (HTML, CSS och JavaScript utan byggsteg).

## Arbetsflöde

- Pusha aldrig direkt till `main`. Gör varje ändring på en egen branch och öppna en pull request.
- När en PR mergas till `main` publicerar `.github/workflows/deploy.yml` sidan automatiskt på GitHub Pages: https://ggravlingen.github.io/ackordjakten/
- Bara `index.html` publiceras.

## Om koden

- Gränssnittet är på svenska.
- Ljudet skapas med Web Audio direkt i webbläsaren.
- Framstegen sparas i `localStorage` under nyckeln `ackordjakten2`. Behåll nyckeln och formatet, eller konvertera gammal data, så att ingen tappar sina framsteg.
- Sidan finns även som artifact på claude.ai, där den kan spara i användarens konto via `window.claude`. Koden faller tillbaka på `localStorage` när det saknas, som på GitHub Pages.
