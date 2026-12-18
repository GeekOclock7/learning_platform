COURS.registre.notion({
  id: 'hasard', titre: 'The right kind of randomness', synonymes: ['randomness', 'random', 'Math.random', 'crypto.getRandomValues', 'randomUUID', 'random token'],
  theme: 'securite', niveau: 'intermédiaire', duree: '6 min', avant: ['hachage', 'session-cookie'],
  resume: 'You’ll know which randomness to use for a game, and which for a secret.',
  html: String.raw`
<p>A computer follows instructions: it can’t really draw lots. It calculates numbers that <b>look</b> random.</p>
<h2>Two kinds of randomness</h2>
<table><tr><th>Tool</th><th>For what</th></tr><tr><td><code>Math.random()</code></td><td>a game, a random color, shuffling cards on screen</td></tr><tr><td><code>crypto.getRandomValues(…)</code>, <code>crypto.randomUUID()</code></td><td>anything that must stay secret: session number, reset link, share token</td></tr></table>
<p><code>Math.random</code> is fast, but a clever person can sometimes guess the next numbers. The randomness from <code>crypto</code> is made so it can’t be guessed.</p>
<div class="analogie"><p>To pick who starts a board game, a die is enough. For a safe’s code, you wouldn’t use the birthday written on the fridge.</p></div>
<h2>Making a token</h2>
<pre>const bytes = crypto.getRandomValues(new Uint8Array(16));
const token = [...bytes].map(o =&gt; o.toString(16).padStart(2, "0")).join("");</pre>
<p>16 random bytes, written in hexadecimal: 32 signs impossible to guess. The longer a token, the better it resists.</p>
<p><code>crypto.randomUUID()</code> gives a unique identifier like <code>3f2b…-…</code>, handy as a file name or a key.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Making a secret with <code>Math.random</code>.</b> It isn’t made to resist someone trying to guess.</li>
<li><b>Using sequential numbers.</b> If your link is <code>/share/41</code>, someone will try <code>/share/42</code>.</li></ul>`,
  questions: [
    { id: 'devinable', q: 'Why avoid <code>Math.random</code> for a session number?', choix: ['It’s too slow', 'Its numbers can sometimes be guessed', 'It doesn’t work in Node.js'], bonne: 1, explication: 'It’s made for games, not secrets.' },
    { id: 'outil', q: 'Which tool for a reset link?', choix: ['<code>Math.random()</code>', 'Today’s date', '<code>crypto.getRandomValues</code>'], bonne: 2, explication: 'A secret needs randomness that can’t be guessed.' },
    { id: 'uuid', q: 'A longer token is harder to guess.', vf: true, explication: 'Each extra byte multiplies the number of possibilities by 256.' }
  ],
  retenir: ['<code>Math.random</code> for games, <code>crypto</code> for secrets.', 'A secret token is long and random.', 'Never use sequential numbers for a private link.']
});
