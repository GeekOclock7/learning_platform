COURS.registre.chapitre({
  id: 'bilan', projet: 'pokebot', titre: 'Wrap-up: connecting all the pieces',
  resume: 'You’ll be able to explain how PokéBot works as a whole, in your own words.',
  notions: ['client-serveur', 'api', 'mediane', 'depannage'],
  exemples: {
    'client-serveur': { section: 'the-complete-map', texte: 'all the project’s pieces in a single diagram.' },
    api: { section: 'the-story-of-a-card', texte: 'the complete path, from the request to eBay to the alert.' },
    mediane: { section: 'the-story-of-a-card', texte: 'the moment when sales become a price.' },
    depannage: { section: 'are-you-ready', texte: 'situations to solve without looking at the course.' }
  },
  html: String.raw`
<h2>The complete map</h2>
<pre>eBay, Vinted, TCGdex
      │ background tasks
      ▼
 database ──► market value calculation
      │                    │
      ▼                    ▼
  protected routes ──► site (browser)
      │
      └──► Discord alerts

Machine: service, backups
Access: tunnel and domain name
Changes: Git, review, update</pre>
<h2>The story of a card</h2>
<p>Try telling it out loud before reading on.</p>
<ol><li>A background task asks eBay’s API for the listings of a set.</li><li>They’re stored in the database, with the status “active.”</li><li>Later, a listing has disappeared. It’s rechecked: it was sold.</li><li>Checks verify the language, the number and the photo. The sale is accepted.</li><li>The sales from the right period give a median: that’s the market value.</li><li>A Vinted listing shows up, 30% cheaper. The bot sends a warning on Discord.</li><li>You open the site. The server checks your session, reads the database and answers in JSON. The page is displayed.</li></ol>
<h2>Ideas to take elsewhere</h2>
<ul><li><b>Separate</b> the code, the data and the settings.</li><li><b>Move in small steps</b>, and leave a trace.</li><li><b>Say “I don’t know”</b> when data is missing.</li><li><b>Add up protections</b> instead of looking for a perfect one.</li><li><b>Measure</b> before fixing.</li><li><b>Plan the way back</b> before you start.</li></ul>
<p>These ideas aren’t about Pokémon. They’ll serve you in any project.</p>
<h2>Are you ready?</h2>
<p>Answer the questions below without rereading the chapters. If one resists you, its explanation tells you where to go back.</p>`,
  ateliers: [],
  questions: [
    { id: 'fuite', q: 'You see a secret token in a commit published an hour ago. What do you do first?', choix: ['I delete the line and forget about it', 'I replace the token with the service', 'I make the site faster'], bonne: 1, explication: 'It may have been copied. Review <a href="#/notion/reglages-secrets">Settings and secrets</a>.' },
    { id: 'cote', q: 'A card has only two sales: 10 and 300 euros. What should the site say?', choix: ['It’s worth 155 euros, for sure', 'The market value is unreliable, sales are missing', 'It’s worth nothing'], bonne: 1, explication: 'Two sales aren’t enough. Review <a href="#/projet/pokebot/cote">Calculating the market value</a>.' },
    { id: 'panne', q: 'The site works on its own machine, but shows 530 from your phone. Where do you look?', choix: ['In the database', 'In the tunnel', 'In the market value calculation'], bonne: 1, explication: 'The site is fine, it’s the path that’s cut. Review <a href="#/projet/pokebot/acces">Being visible from the Internet</a>.' },
    { id: 'fige', q: 'The whole site freezes for a second at every photo comparison. What’s the right solution?', choix: ['Add <code>await</code>', 'Do the calculation in a worker', 'Restart every hour'], bonne: 1, explication: 'It’s real computation, not waiting. Review <a href="#/projet/pokebot/images">Comparing two photos</a>.' },
    { id: 'maj', q: 'Before updating the site, what should you always have?', choix: ['A new domain name', 'A backup and a way to roll back', 'Two machines turned on'], bonne: 1, explication: 'Review <a href="#/projet/pokebot/mise-a-jour">From idea to live site</a>.' },
    { id: 'titre', q: 'A listing title contains a <code>&lt;script&gt;</code> tag. What should the page do?', choix: ['Display it as text', 'Run it', 'Close itself'], bonne: 0, explication: 'What comes from a stranger is text, never a command. Review <a href="#/notion/injection">Injections</a>.' }
  ]
});
