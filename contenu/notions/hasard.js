COURS.registre.notion({
  id: 'hasard', titre: 'Le bon hasard', synonymes: ['hasard', 'aléatoire', 'Math.random', 'crypto.getRandomValues', 'randomUUID', 'jeton aléatoire'],
  theme: 'securite', niveau: 'intermédiaire', duree: '6 min', avant: ['hachage', 'session-cookie'],
  resume: 'Tu sauras quel hasard utiliser pour un jeu, et lequel pour un secret.',
  html: String.raw`
<p>Un ordinateur suit des instructions : il ne sait pas vraiment tirer au sort. Il calcule des nombres qui <b>ont l’air</b> pris au hasard.</p>
<h2>Deux sortes de hasard</h2>
<table><tr><th>Outil</th><th>Pour quoi</th></tr><tr><td><code>Math.random()</code></td><td>un jeu, une couleur au hasard, mélanger des cartes à l’écran</td></tr><tr><td><code>crypto.getRandomValues(…)</code>, <code>crypto.randomUUID()</code></td><td>tout ce qui doit rester secret : numéro de session, lien de réinitialisation, jeton de partage</td></tr></table>
<p><code>Math.random</code> est rapide, mais quelqu’un d’habile peut parfois deviner les nombres suivants. Le hasard de <code>crypto</code> est fait pour qu’on ne puisse pas le deviner.</p>
<div class="analogie"><p>Pour choisir qui commence au jeu de société, un dé suffit. Pour le code d’un coffre-fort, tu ne prendrais pas la date d’anniversaire écrite sur le frigo.</p></div>
<h2>Fabriquer un jeton</h2>
<pre>const octets = crypto.getRandomValues(new Uint8Array(16));
const jeton = [...octets].map(o =&gt; o.toString(16).padStart(2, "0")).join("");</pre>
<p>16 octets tirés au hasard, écrits en hexadécimal : 32 signes impossibles à deviner. Plus un jeton est long, plus il résiste.</p>
<p><code>crypto.randomUUID()</code> donne un identifiant unique du type <code>3f2b…-…</code>, pratique comme nom de fichier ou comme clé.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Fabriquer un secret avec <code>Math.random</code>.</b> Il n’est pas fait pour résister à quelqu’un qui cherche à deviner.</li>
<li><b>Utiliser un numéro qui se suit.</b> Si ton lien est <code>/partage/41</code>, quelqu’un essaiera <code>/partage/42</code>.</li></ul>`,
  questions: [
    { id: 'devinable', q: 'Pourquoi éviter <code>Math.random</code> pour un numéro de session ?', choix: ['Il est trop lent', 'Ses nombres peuvent parfois être devinés', 'Il ne marche pas dans Node.js'], bonne: 1, explication: 'Il est fait pour les jeux, pas pour les secrets.' },
    { id: 'outil', q: 'Quel outil pour un lien de réinitialisation ?', choix: ['<code>Math.random()</code>', 'La date du jour', '<code>crypto.getRandomValues</code>'], bonne: 2, explication: 'Un secret demande un hasard impossible à deviner.' },
    { id: 'uuid', q: 'Un jeton plus long est plus difficile à deviner.', vf: true, explication: 'Chaque octet ajouté multiplie le nombre de possibilités par 256.' }
  ],
  retenir: ['<code>Math.random</code> pour jouer, <code>crypto</code> pour les secrets.', 'Un jeton secret est long et tiré au hasard.', 'Jamais de numéro qui se suit pour un lien privé.']
});
