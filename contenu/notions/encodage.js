COURS.registre.notion({
  id: 'encodage', titre: 'Comment le texte devient des nombres', synonymes: ['encodage', 'utf-8', 'unicode', 'base64', 'hexadécimal'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '9 min', avant: ['texte', 'recevoir-fichiers'],
  resume: 'Tu sauras pourquoi des accents s’affichent mal, et tu sauras reconnaître UTF-8, l’hexadécimal et Base64.',
  html: String.raw`
<p>Un ordinateur ne connaît que des nombres. Chaque caractère reçoit donc un numéro. <b>Unicode</b> donne un numéro à presque tous les caractères du monde : lettres, accents, idéogrammes, émojis.</p>
<h2>UTF-8</h2>
<p>Il faut ensuite écrire ces numéros en octets : c’est l’<b>encodage</b>. Un octet est un petit paquet de 8 chiffres, chacun 0 ou 1. Le plus courant est <b>UTF-8</b>. Une lettre simple prend un octet, un « é » en prend deux, un émoji quatre.</p>
<p>Si un fichier écrit en UTF-8 est lu avec un autre encodage, « é » devient « Ã© ». Quand tu vois ces signes bizarres, pense d’abord à l’encodage.</p>
<h2>Compter les caractères</h2>
<p>En JavaScript, <code>"😀".length</code> vaut <b>2</b>, et non 1. <code>length</code> compte des morceaux internes, pas ce que voit un humain. Pour compter vraiment, on utilise <code>Intl.Segmenter</code>, qui reconnaît les caractères visibles.</p>
<h2>Écrire des octets avec du texte</h2>
<table><tr><th>Écriture</th><th>Principe</th><th>Exemple</th></tr><tr><td>hexadécimal</td><td>16 signes, de 0 à F ; deux par octet</td><td><code>ff</code> vaut 255</td></tr><tr><td>Base64</td><td>64 signes ; 3 octets deviennent 4 signes</td><td><code>btoa("Lea")</code> donne <code>TGVh</code></td></tr><tr><td>Base64URL</td><td>Base64 sans <code>+</code> ni <code>/</code>, pour tenir dans une adresse</td><td>jetons, liens</td></tr></table>
<p>Base64 sert à faire voyager des octets là où seul du texte passe : une image dans un e-mail, un jeton dans une adresse. Ce n’est <b>pas</b> un chiffrement : n’importe qui peut le décoder.</p>`,
  ateliers: [
    { id: 'decoder', type: 'javascript', titre: 'Encoder n’est pas cacher', consigne: '<p><code>btoa</code> écrit un texte en Base64, <code>atob</code> fait l’inverse. Complète <code>decoder</code>, et constate qu’il n’y a besoin d’aucune clé.</p>', indice: '<code>return atob(texte);</code>', depart: 'const cache = btoa("motdepasse");\nconsole.log(cache);\n\nfunction decoder(texte) {\n  return texte;\n}\n\nconsole.log(decoder(cache));', solution: 'const cache = btoa("motdepasse");\nconsole.log(cache);\n\nfunction decoder(texte) {\n  return atob(texte);\n}\n\nconsole.log(decoder(cache));', attendu: { tests: [{ expression: 'decoder(btoa("motdepasse"))', vaut: 'motdepasse', message: 'Le texte d’origine devrait revenir.' }, { expression: 'decoder("TGVh")', vaut: 'Lea', message: '« TGVh » est « Lea » en Base64.' }] }, bravo: 'Aucune clé, aucun secret : Base64 n’est qu’une autre écriture.' }
  ],
  pieges: String.raw`<ul><li><b>Croire que Base64 cache quelque chose.</b> <code>atob</code> le décode en une ligne.</li>
<li><b>Couper un texte à un nombre de <code>length</code>.</b> Tu peux couper un émoji en deux et afficher un signe cassé.</li></ul>`,
  questions: [
    { id: 'utf8', q: '« é » s’affiche « Ã© ». Cause probable ?', choix: ['Un mauvais encodage à la lecture', 'Un virus', 'Un disque plein'], bonne: 0, explication: 'Le fichier a été lu comme s’il n’était pas en UTF-8.' },
    { id: 'longueur', q: 'Que vaut <code>"😀".length</code> en JavaScript ?', choix: ['1', '2', '4'], bonne: 1, explication: '<code>length</code> ne compte pas ce que voit un humain.' },
    { id: 'base64', q: 'Base64 protège un mot de passe.', vf: false, explication: 'C’est une écriture, pas un secret.' }
  ],
  retenir: ['Unicode numérote les caractères, UTF-8 les écrit en octets.', '<code>length</code> ne compte pas toujours ce qu’on voit.', 'Base64 et l’hexadécimal écrivent des octets en texte, sans rien cacher.']
});
