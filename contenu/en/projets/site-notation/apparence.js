COURS.registre.chapitre({
  id: 'apparence', projet: 'site-notation', titre: 'The look',
  resume: 'You’ll know how a few named colors give a whole site its style.',
  notions: ['css-adaptable', 'mise-en-forme-css', 'accessibilite', 'site-installable', 'entetes-securite'],
  exemples: {
    'css-adaptable': { section: 'colors-with-a-role', texte: 'named colors, two themes.' },
    'mise-en-forme-css': { section: 'colors-with-a-role', texte: 'Tailwind’s small classes, for real.' },
    'accessibilite': { section: 'usable-by-everyone', texte: 'a gallery you control with a keyboard and a finger.' },
    'site-installable': { section: 'usable-by-everyone', texte: 'the site added to the home screen.' },
    'entetes-securite': { section: 'an-instruction-not-to-forget', texte: 'a new service blocked by the browser’s list.' }
  },
  html: String.raw`
<h2>Colors with a role</h2>
<p>The style is inspired by video game menus: an almost black background and one bright color. Each color has a <b>role</b>, not just a shade. Real excerpt, shortened:</p>
<pre>:root {
  --bg: #0a0a0c;
  --accent: #ffd60a;
  --heart: #ff4fb0;
  --good: #2ee38a;
  --bad: #ff5468;
}</pre><ul><li><code>--accent</code>, a bright yellow, marks what you can click;</li>
<li><code>--heart</code>, a pink, is reserved for the “heart” score;</li>
<li><code>--good</code> and <code>--bad</code> are for ratings; the middle ones have their own yellow, softer than the one on buttons.</li></ul>
<p>When a color has a single meaning, visitors learn it without thinking. The rest of the layout uses Tailwind.</p>
<h2>Light or dark</h2>
<p>The dark theme is the starting one. The button changes an attribute on the page, and remembers your choice:</p>
<pre>document.documentElement.dataset.theme = next;
try { localStorage.setItem("theme", next); } catch {}</pre>
<p>The <code>try</code> is useful: some browsers refuse this memory. The theme still changes, it will just be forgotten.</p>
<p>A tiny script reads this choice <b>before</b> showing the page. Without it, a visitor using the light theme would see a black flash on every page.</p>
<h2>Usable by everyone</h2>
<ul><li>Buttons without text have a name for screen readers.</li>
<li>The image gallery works with a mouse, a finger and a keyboard: Escape to close, the arrows to move on.</li>
<li>A rating always shows its number: the color only helps.</li>
<li>A manifest lets you add the site to the phone’s home screen.</li></ul>
<h2>An instruction not to forget</h2>
<p>The site sends the browser the list of allowed sources, the CSP. So adding a new service, a font or a measurement tool means completing this list. Otherwise, the browser blocks it, and nothing shows up. After each addition, open the page and look at the browser’s console.</p>`,
  ateliers: [],
  questions: [
    { id: 'jaune', q: 'What does the bright yellow mark on this site?', choix: ['An error', 'What you can click', 'The heart score'], bonne: 1, explication: 'That’s its only role.' },
    { id: 'flash', q: 'Why read the theme before showing the page?', choix: ['To avoid a flash of the wrong color', 'To save space', 'To share it'], bonne: 0, explication: 'Otherwise, the page first appears in the starting theme.' },
    { id: 'couleur', q: 'A rating is always shown with its number, not only with a color.', vf: true, explication: 'Some people have trouble telling colors apart.' }
  ]
});
