COURS.registre.notion({
  id: 'expression-reguliere', titre: 'Les expressions régulières', synonymes: ['regex', 'motif'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '9 min', avant: ['condition'],
  resume: 'Tu sauras décrire la forme d’un texte à chercher, comme « deux chiffres suivis de mars ».',
  html: String.raw`
<p>Chercher le mot « lot » est facile. Mais comment chercher « un nombre suivi de cartes », quel que soit le nombre ? Une <b>expression régulière</b> décrit la <b>forme</b> d’un texte. On dit souvent <i>regex</i>.</p>
<div class="analogie"><p>Sur une fiche de recherche, on n’écrit pas toujours un nom exact. « Une voiture bleue dont la plaque finit par deux chiffres » décrit ce qu’on cherche. Une regex fait la même chose avec du texte.</p></div>
<pre>/\d+ cartes/.test("lot de 12 cartes")   // true</pre>
<p>En JavaScript, elle s’écrit entre deux barres <code>/</code>. <code>test</code> répond vrai ou faux. Ici, <code>\d+</code> veut dire « un ou plusieurs chiffres ».</p>
<table><tr><th>Signe</th><th>Veut dire</th></tr><tr><td><code>\d</code></td><td>un chiffre</td></tr><tr><td><code>+</code></td><td>une fois ou plus</td></tr><tr><td><code>?</code></td><td>peut-être là, peut-être pas : <code>lots?</code> trouve « lot » et « lots »</td></tr>
<tr><td><code>|</code></td><td>ou : <code>chat|chien</code></td></tr><tr><td><code>[2-9]</code></td><td>un caractère de 2 à 9</td></tr><tr><td><code>\b</code></td><td>le bord d’un mot : <code>\blot\b</code> ignore « pilote »</td></tr><tr><td><code>i</code> à la fin</td><td>ignore les majuscules : <code>/lot/i</code></td></tr></table>
<p>Personne ne connaît tous les signes par cœur. On lit une regex morceau par morceau, et on l’essaie sur des exemples.</p>
<h2>Vérifier le texte entier</h2>
<p>Sans précision, un motif peut se trouver n’importe où dans le texte. Deux signes l’obligent à correspondre du début à la fin :</p>
<pre>/\d{4}/.test("abc2026xyz")     // true
/^\d{4}$/.test("abc2026xyz")   // false</pre>
<ul><li><code>^</code> est le début du texte, <code>$</code> est la fin ;</li><li><code>{4}</code> veut dire « exactement 4 fois », et <code>{3,20}</code> « de 3 à 20 fois » ;</li><li><code>[A-Za-z0-9]</code> est une lettre sans accent ou un chiffre.</li></ul>`,
  ateliers: [{ id: 'lot', type: 'javascript', titre: 'Repérer les lots', consigne: '<p>La fonction doit répondre <code>true</code> pour « lot » ou « lots », en mot entier, avec ou sans majuscule. Elle se trompe sur « pilote » et sur « Lots ». Corrige le motif.</p>',
    indice: 'Entoure le mot avec <code>\\b</code>, rends le s facultatif avec <code>?</code>, et ajoute <code>i</code> après la dernière barre : <code>/\\blots?\\b/i</code>.',
    depart: 'const estLot = titre => /lot/.test(titre);\n\nconsole.log(estLot("Lots de billes"));\nconsole.log(estLot("pilote en bois"));', solution: 'const estLot = titre => /\\blots?\\b/i.test(titre);\n\nconsole.log(estLot("Lots de billes"));\nconsole.log(estLot("pilote en bois"));',
    attendu: { tests: [{ expression: 'estLot("Lots de billes")', vaut: true, message: '« Lots de billes » devrait être reconnu.' }, { expression: 'estLot("un lot")', vaut: true, message: '« un lot » devrait être reconnu.' }, { expression: 'estLot("pilote en bois")', vaut: false, message: '« pilote en bois » n’est pas un lot.' }] } }],
  pieges: String.raw`<ul><li><b>Un motif trop large.</b> Essaie toujours des textes qui doivent être trouvés <b>et</b> des textes qui ne doivent pas l’être.</li>
<li><b>Le point.</b> Il veut dire « n’importe quel caractère ». Pour un vrai point, écris <code>\.</code></li></ul>`,
  questions: [
    { id: 'chiffres', q: 'Que cherche <code>\\d+</code> ?', choix: ['La lettre d', 'Un ou plusieurs chiffres', 'Un signe plus'], bonne: 1, explication: '<code>\\d</code> est un chiffre, <code>+</code> veut dire « une fois ou plus ».' },
    { id: 'option', q: '<code>/cartes?/</code> trouve…', choix: ['seulement « cartes? »', '« carte » et « cartes »', 'seulement « cartes »'], bonne: 1, explication: 'Le point d’interrogation rend le s facultatif.' },
    { id: 'bord', q: 'À quoi sert <code>\\b</code> autour d’un mot ?', choix: ['À le mettre en gras', 'À trouver le mot entier, pas un morceau d’un autre', 'À ignorer les majuscules'], bonne: 1, explication: 'Il marque le bord d’un mot. Pour les majuscules, c’est <code>i</code>.' }
  ],
  retenir: ['Une regex décrit la forme d’un texte, pas un mot exact.', 'Elle se lit morceau par morceau.', 'On la teste sur de bons et de mauvais exemples.']
});
