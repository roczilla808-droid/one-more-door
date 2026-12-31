# one-more-door
4 executive level enterprise LLMs Claude Ultra Fable 5.2 Extra High  Codex Pro Astra 6.3 MAX, IBM Enterprise Max, Gemini Ultra Carbon Max

## One More Door

Which public restroom would you fund? Compare twelve fictional walks at noon and 6 PM, then see what changes when a door closes on the way home.

![One More Door](media/01-Cover.png)

Download [One-More-Door.html](One-More-Door.html) and open it in a browser. The simulator runs offline. For the one-minute example, choose Library and Market with a 16-minute limit. Change the departure from 5:33 PM to 5:34 PM.

[Project story and AI contributions](Devpost.md) · [Demo video](Walkthrough.webm) · [Screenshot](return.png)

### Development

The source files are index.html, model.js and app.js. Use Node.js to run the following commands.

- `node build.cjs` regenerates the standalone HTML file.
- `node test.cjs` checks the timing model.
- `node browser.cjs` checks the interface with Playwright and Microsoft Edge.
- `node verify.cjs` checks the standalone file and video with the same tools.
