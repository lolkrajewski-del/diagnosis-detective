# Diagnosis Detective

A small bilingual (Polish/English) medical guessing game. Plain HTML, CSS and JavaScript: no build step, no accounts, no tracking code. Progress is stored in the player's own browser.

## Edit the content

Everything is in `cases.js`, with instructions at the top of the file:

- `gift`: the name, and the message shown when the tree is complete
- `solo`: the 12 tree cases
- `family`: the 6 family duel cases
- `decoys`: wrong answers for the search list

The 48 easier anatomy, histology and first-year questions are in `firstyear.js`, with their own instructions at the top.

Open `index.html` in a browser to check your changes. If the page is blank, a quotation mark or comma in `cases.js` or `firstyear.js` is probably missing.

## Publish on GitHub Pages (free)

1. Create a **public** repository on GitHub and push these files to its `main` branch.
2. In the repository, open Settings > Pages.
3. Under "Build and deployment", choose "Deploy from a branch", then `main` and `/ (root)`, and save.
4. After a minute or two the game is at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

Every later push to `main` updates the game. Keep the case `id` values unchanged, because saved progress depends on them.

## Medical content

Patients are invented. Each case and each Italian fact links to its sources inside the game, on the screen shown after a case ends. This is a game, not medical advice.
