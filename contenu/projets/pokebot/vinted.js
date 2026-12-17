COURS.registre.chapitre({
  id: 'vinted', projet: 'pokebot', titre: 'Vinted et le catalogue des cartes',
  resume: 'Tu sauras lire des informations dans une page web, et pourquoi cette méthode est fragile.',
  notions: ['langages-web', 'expression-reguliere', 'api'],
  exemples: {
    'langages-web': { section: 'lire-une-page-au-lieu-d-une-api', texte: 'le programme cherche les annonces directement dans le HTML.' },
    'expression-reguliere': { section: 'extraire-un-prix', texte: 'un motif retrouve le prix dans une phrase.' },
    api: { section: 'tcgdex-le-catalogue', texte: 'une API libre, sans clé, qui connaît toutes les cartes.' }
  },
  html: String.raw`
<h2>Lire une page au lieu d’une API</h2>
<p>Vinted n’a pas d’API ouverte à tous. PokéBot demande donc la page de recherche, comme un navigateur, et cherche les annonces dans le HTML reçu. Cette méthode s’appelle le <b>scraping</b>.</p>
<p>Elle demande des règles claires. Celles du projet : seulement des pages publiques, peu de demandes, et aucun contournement des protections. Avant de faire pareil, lis toujours les conditions du site : beaucoup limitent ou interdisent cette pratique.</p>
<h2>Extraire un prix</h2>
<p>Le texte d’une annonce ressemble à « Dracaufeu, état : bon, 12,00 €, 13,40 € ». Le premier prix est celui de la carte, le second inclut les frais. Le code prend le premier nombre suivi du signe € :</p>
<pre>const priceMatch = titre.match(/(\d+(?:[.,]\d+)?)\s*€/);
const price = priceMatch ? parseFloat(priceMatch[1].replace(',', '.')) : null;</pre>
<ul><li><code>\d+</code> : un ou plusieurs chiffres ;</li><li><code>(?:[.,]\d+)?</code> : peut-être une virgule ou un point, puis d’autres chiffres ;</li><li><code>\s*€</code> : peut-être des espaces, puis €.</li></ul>
<p>JavaScript écrit les nombres avec un point. <code>replace</code> change donc la virgule, et <code>parseFloat</code> transforme le texte en nombre.</p>
<h2>Trois jours de silence</h2>
<p>Un jour de décembre, Vinted a déplacé une information dans ses pages. PokéBot recevait toujours la page, mais ne trouvait plus aucun titre. Il n’y avait <b>aucune erreur</b>, seulement « 0 annonce », pendant trois jours.</p>
<p>La leçon : une page peut changer sans prévenir. Il faut surveiller les résultats, pas seulement les erreurs. « Zéro annonce » sur une recherche habituelle est un signal d’alarme.</p>
<h2>Être prudent sur une vente</h2>
<p>Une annonce où l’achat est impossible est-elle vendue ? Elle peut être seulement réservée. PokéBot attend donc 24 heures et revérifie avant de l’enregistrer comme une vente.</p>
<h2>TCGdex, le catalogue</h2>
<p><b>TCGdex</b> est un catalogue libre des cartes Pokémon, avec une API publique, sans clé. PokéBot y trouve le nom, le numéro, l’image et les versions d’environ 20 000 cartes. Il lit seulement les nouvelles séries chaque jour, et tout le catalogue une fois par semaine, avec une petite pause entre deux demandes. C’est une politesse envers un service gratuit.</p>`,
  ateliers: [{ id: 'alarme', type: 'javascript', titre: 'Repérer un silence anormal', consigne: '<p>Complète <code>alerte</code> : elle reçoit le nombre d’annonces d’aujourd’hui et le nombre habituel. Elle répond <code>true</code> si l’on trouve <b>zéro annonce</b> alors que l’habitude est de <b>10 ou plus</b>.</p>', indice: 'Relie deux conditions : <code>return aujourdhui === 0 &amp;&amp; habitude &gt;= 10;</code>',
    depart: 'function alerte(aujourdhui, habitude) {\n  return false;\n}\n\nconsole.log(alerte(0, 40));\nconsole.log(alerte(0, 1));', solution: 'function alerte(aujourdhui, habitude) {\n  return aujourdhui === 0 && habitude >= 10;\n}\n\nconsole.log(alerte(0, 40));\nconsole.log(alerte(0, 1));',
    attendu: { tests: [{ expression: 'alerte(0, 40)', vaut: true, message: 'Zéro au lieu de 40 : il faut alerter.' }, { expression: 'alerte(0, 1)', vaut: false, message: 'Pour une carte rare, zéro annonce est normal.' }, { expression: 'alerte(25, 40)', vaut: false, message: 'Avec 25 annonces, tout va bien.' }, { expression: 'alerte(0, 10)', vaut: true, message: 'À partir de 10 annonces d’habitude, il faut alerter.' }] } }],
  questions: [
    { id: 'fragile', q: 'Pourquoi le scraping est-il plus fragile qu’une API ?', choix: ['La page peut changer à tout moment, sans prévenir', 'Le HTML est plus lent à taper', 'Il faut une clé'], bonne: 0, explication: 'Une API est faite pour être stable. Une page est faite pour les humains.' },
    { id: 'zero', q: 'Pourquoi la panne a-t-elle duré trois jours ?', choix: ['Le site était éteint', 'Rien n’affichait d’erreur : le résultat était juste vide', 'Vinted était fermé'], bonne: 1, explication: 'Un programme peut fonctionner et ne plus rien trouver.' },
    { id: 'pause', q: 'Pourquoi faire une pause entre deux demandes à TCGdex ?', choix: ['Pour ménager un service gratuit', 'Pour économiser de l’argent', 'Parce que le texte est long'], bonne: 0, explication: 'Un bon programme respecte ceux qu’il interroge.' }
  ]
});
