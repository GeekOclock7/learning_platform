COURS.registre.chapitre({
  id: 'ebay', projet: 'pokebot', titre: 'eBay : une API et un budget',
  resume: 'Tu sauras comment PokéBot interroge eBay et répartit ses 5 000 demandes de la journée.',
  notions: ['api', 'jeton-acces', 'tache-de-fond'],
  exemples: {
    api: { section: 'la-porte-officielle', texte: 'ce que l’API d’eBay donne, et ce qu’elle refuse.' },
    'jeton-acces': { section: 'un-laissez-passer-de-deux-heures', texte: 'la fonction qui réutilise le jeton tant qu’il est valable.' },
    'tache-de-fond': { section: 'finir-la-journee-pile-a-zero', texte: 'un rythme calculé pour étaler les demandes sur 24 heures.' }
  },
  html: String.raw`
<h2>La porte officielle</h2>
<p>eBay propose plusieurs API. PokéBot utilise <b>Browse</b>, « parcourir ». Elle permet de chercher des annonces en cours et de lire une annonce précise.</p>
<p>Mais elle ne donne pas la liste des ventes terminées. C’est gênant, car une cote se calcule avec des ventes. D’où l’idée centrale du projet : <b>noter les annonces, puis revenir les voir plus tard</b>. Une annonce terminée indique combien d’exemplaires ont été vendus.</p>
<h2>Un laissez-passer de deux heures</h2>
<pre>async function getEbayToken() {
  if (_ebayToken &amp;&amp; Date.now() &lt; _ebayTokenExpiry) return _ebayToken;
  …
  _ebayToken = res.data.access_token;
  _ebayTokenExpiry = Date.now() + (res.data.expires_in - 60) * 1000;
  return _ebayToken;
}</pre>
<p>La première ligne dit : « si j’ai un jeton et qu’il n’est pas périmé, je le réutilise ». Sinon, la fonction en demande un nouveau. Elle retire 60 secondes à sa durée, pour ne pas être surprise au milieu d’une demande. <code>Date.now()</code> donne l’heure en millisecondes, d’où la multiplication par 1 000.</p>
<h2>Compter chaque demande</h2>
<p>eBay autorise 5 000 demandes par jour. Les tâches automatiques s’arrêtent à 4 950 : les 50 dernières sont gardées pour les recherches lancées à la main.</p>
<p>Toutes ces tâches passent par <b>une seule fonction</b>. Elle vérifie le budget, compte la demande, puis l’envoie. Un seul endroit à contrôler, donc un seul endroit où se tromper.</p>
<p>Un détail a causé une erreur : la journée d’eBay ne commence pas à minuit en France, mais à minuit en Californie, vers 9 h du matin chez nous. Le compteur suit donc ce fuseau horaire.</p>
<h2>Finir la journée pile à zéro</h2>
<p>Tout dépenser en une heure rendrait PokéBot aveugle le reste de la journée. Il calcule donc son rythme : le temps restant, divisé par le nombre de demandes restantes.</p>
<p>Exemple : il reste 12 heures, soit 43 200 secondes, et 3 150 demandes. Cela fait une demande toutes les 14 secondes environ. Si tu lances une recherche à la main, le budget baisse et le rythme ralentit tout seul.</p>
<h2>Une seule à la fois</h2>
<p>Les tâches partagent un <b>verrou</b>. Celle qui veut parler à eBay vérifie que personne ne le fait déjà. Sinon, elle passe son tour et réessaiera.</p>`,
  ateliers: [{ id: 'rythme', type: 'javascript', titre: 'Calculer le rythme', consigne: '<p>Complète <code>attente</code> : elle reçoit le nombre de secondes et de demandes restantes, et renvoie le nombre de secondes entre deux demandes. S’il ne reste <b>aucune</b> demande, elle renvoie <code>null</code>.</p>',
    indice: 'Traite d’abord le cas zéro : <code>if (demandes === 0) { return null; }</code>, puis renvoie <code>secondes / demandes</code>.',
    depart: 'function attente(secondes, demandes) {\n  return 0;\n}\n\nconsole.log(attente(43200, 3150));\nconsole.log(attente(3600, 0));', solution: 'function attente(secondes, demandes) {\n  if (demandes === 0) { return null; }\n  return secondes / demandes;\n}\n\nconsole.log(attente(43200, 3150));\nconsole.log(attente(3600, 0));',
    attendu: { tests: [{ expression: 'attente(3600, 360)', vaut: 10, message: '3 600 secondes pour 360 demandes : une toutes les 10 secondes.' }, { expression: 'attente(3600, 0)', vaut: null, message: 'Sans demande restante, il faut renvoyer null.' }] }, bravo: 'Diviser par zéro donnerait Infinity en JavaScript : mieux vaut prévoir le cas.' }],
  questions: [
    { id: 'ventes', q: 'Pourquoi PokéBot revient-il voir d’anciennes annonces ?', choix: ['Parce que l’API ne donne pas les ventes terminées', 'Pour changer leur prix', 'Par erreur'], bonne: 0, explication: 'Il construit lui-même son historique de ventes.' },
    { id: 'unique', q: 'Quel est l’intérêt de faire passer toutes les demandes par une seule fonction ?', choix: ['Le compte est toujours juste', 'eBay l’exige', 'Cela double le quota'], bonne: 0, explication: 'Aucune tâche ne peut oublier de compter.' },
    { id: 'reserve', q: 'Pourquoi s’arrêter à 4 950 au lieu de 5 000 ?', choix: ['Par superstition', 'Pour garder des demandes aux recherches manuelles', 'Parce que le compteur est limité'], bonne: 1, explication: 'Sinon, les tâches automatiques pourraient tout prendre.' }
  ]
});
