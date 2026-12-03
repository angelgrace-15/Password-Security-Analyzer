# PassGuard

A small learning project for checking password strength, creating stronger passwords, and practising keeping accounts in one place. Everything runs in the browser. Nothing is sent to a server.

## Pages

| Page | File | What it does |
| --- | --- | --- |
| Home | `index.html` | Friendly intro, three steps, tool guide, quick habits and questions |
| Analyzer | `analyzer.html` | Strength label, rule checklist, time to crack, tips |
| Generator | `generator.html` | Random password or passphrase, copy, test, save to vault |
| Vault | `vault.html` | Add, search, edit and delete practice accounts, health score, export, clear all |

## Files

| File | Used by |
| --- | --- |
| `style.css` | every page |
| `menu.js` | every page (mobile menu) |
| `strength.js` | analyzer, generator, vault (rules, levels, tips, crack time) |
| `storage.js` | home, analyzer, vault (reads and writes saved accounts) |
| `home.js` | home (saved counts, soft fade-in on scroll) |
| `analyzer.js` | analyzer |
| `generator.js` | generator |
| `vault.js` | vault |

## How to run

Open `index.html` in a browser. Or open the folder in VS Code and use Live Server (usually `http://localhost:5500`).

## How the pages link together

- Analyzer: "Create a stronger one" goes to the generator.
- Generator: "Test this password" goes to the analyzer. "Save to Vault" goes to the vault with the password filled in.
- Vault: "Check strength" goes to the analyzer. "Add account" jumps to the form.
- Every page has the navbar and a "Next step" link at the bottom.

## Notes

- Saved accounts are stored as plain text in `localStorage`. Use made-up passwords only.
- The time to crack is a simple estimate for learning, not a security guarantee.
- The passphrase mode uses 4 words from a short list plus a number. It is easy to remember, but for important accounts a longer random password is stronger.
- The animation is on the home page only: the hero fades in, sections fade in on scroll, and the example bar fills. Animation is turned off for people who prefer reduced motion.

## Screenshots

Add screenshots of each page here for your portfolio.
