COURS.registre.chapitre({
  id: 'ebay', projet: 'pokebot', titre: 'eBay : une API et un budget',
  resume: 'Tu sauras comment PokéBot interroge eBay et répartit ses 5 000 demandes de la journée.',
  notions: ['api', 'jeton-acces', 'tache-de-fond', 'dates-fuseaux', 'file-attente'],
  exemples: {
    api: { section: 'la-porte-officielle', texte: 'ce que l’API d’eBay donne, et ce qu’elle refuse.' },
    'jeton-acces': { section: 'un-laissez-passer-de-deux-heures', texte: 'la fonction qui réutilise le jeton tant qu’il est valable.' },
    'tache-de-fond': { section: 'finir-la-journee-pile-a-zero', texte: 'un rythme calculé pour étaler les demandes sur 24 heures.' },
    'dates-fuseaux': { section: 'la-journee-commence-en-californie', texte: 'une ligne qui donne la date du jour à l’autre bout du monde.' },
    'file-attente': { section: 'quatre-taches-un-budget', texte: 'un nombre limité de demandes, partagé entre quatre tâches.' }
  },
  html: String.raw`
<h2>La porte officielle</h2>
<p>eBay propose plusieurs API. PokéBot utilise <b>Browse</b>, « parcourir ». Elle permet de chercher des annonces en cours et de lire une annonce précise.</p>
<p>Mais elle ne donne pas la liste des ventes terminées. C’est gênant, car une cote se calcule avec des ventes. D’où l’idée centrale du projet : <b>noter les annonces, puis revenir les voir plus tard</b>. Une annonce terminée indique combien d’exemplaires ont été vendus.</p>
<h2>Les portes fermées</h2>
<p>Le projet a essayé d’autres chemins pour obtenir les ventes :</p><ul><li>une API réservée aux partenaires d’eBay ;</li><li>une ancienne API, arrêtée ;</li><li>la page des ventes terminées, souvent refusée aux robots.</li></ul><p>Le code coupe une méthode qui vient d’échouer, au lieu d’insister : c’est un <b>disjoncteur</b>. Il a aussi contenu un outil qui déguisait le navigateur en visiteur humain. Il a été <b>retiré</b>, car il allait contre les règles du projet. Le navigateur utilisé est désormais ordinaire, et il fait une pause d’une heure si eBay refuse.</p>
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
<h2>La journée commence en Californie</h2>
<pre>const ebayQuotaDay = () =&gt; new Date().toLocaleDateString('en-CA',
  { timeZone: 'America/Los_Angeles' });</pre><p>Cette ligne donne la date du jour en Californie, sous la forme 2026-12-17. Quand elle change, le compteur repart à zéro.</p><p>Le compteur est écrit sur le disque toutes les dix demandes, pour survivre à un redémarrage sans user la carte mémoire. Et toutes les 30 minutes, PokéBot demande à eBay son propre décompte, puis corrige le sien. Deux compteurs finissent toujours par s’écarter.</p>
<h2>Quatre tâches, un budget</h2>
<table><tr><th>Tâche</th><th>Travail</th><th>Rythme</th></tr><tr><td><code>ebay-cards</code></td><td>chercher les cartes suivies</td><td>une toutes les 2 min 30 au plus</td></tr><tr><td><code>ebay-series</code></td><td>repérer les annonces, série par série</td><td>une page par minute au plus</td></tr><tr><td><code>ebay-sweep</code></td><td>parcourir des séries entières pour voir ce qui a disparu</td><td>une page toutes les 30 secondes au plus</td></tr><tr><td><code>ebay-checks</code></td><td>relire les annonces pour détecter les ventes</td><td>tout ce qui reste</td></tr></table><p>Les trois premières ont un budget réservé. La dernière utilise le reste, au rythme calculé plus bas.</p>
<h2>Finir la journée pile à zéro</h2>
<p>Tout dépenser en une heure rendrait PokéBot aveugle le reste de la journée. Il calcule donc son rythme : le temps restant, divisé par le nombre de demandes restantes.</p>
<p>Exemple : il reste 12 heures, soit 43 200 secondes, et 3 150 demandes. Cela fait une demande toutes les 14 secondes environ. Si tu lances une recherche à la main, le budget baisse et le rythme ralentit tout seul.</p>
<h2>Une seule à la fois</h2>
<p>Les tâches partagent un <b>verrou</b>. Celle qui veut parler à eBay vérifie que personne ne le fait déjà. Sinon, elle passe son tour et réessaiera.</p>
<h2>Vingt annonces d’un coup ?</h2>
<p>Une demande spéciale permet de lire vingt annonces à la fois. Mais eBay la refuse pour ces clés. Le programme le remarque et revient tout seul à la lecture une par une. Un bon programme essaie le mieux, et sait se contenter du possible.</p>
<h2>Les recherches lancées à la main</h2>
<p>Quand tu demandes une analyse, quelqu’un attend devant l’écran. PokéBot essaie d’abord la page des ventes, une visite à la fois, avec une pause de 15 à 30 secondes entre deux. En dernier recours, il interroge l’API. C’est pour ces recherches que 50 demandes sont gardées chaque jour.</p>`,
  ateliers: [{ id: 'rythme', type: 'javascript', titre: 'Calculer le rythme', consigne: '<p>Complète <code>attente</code> : elle reçoit le nombre de secondes et de demandes restantes, et renvoie le nombre de secondes entre deux demandes. S’il ne reste <b>aucune</b> demande, elle renvoie <code>null</code>.</p>',
    indice: 'Traite d’abord le cas zéro : <code>if (demandes === 0) { return null; }</code>, puis renvoie <code>secondes / demandes</code>.',
    depart: 'function attente(secondes, demandes) {\n  return 0;\n}\n\nconsole.log(attente(43200, 3150));\nconsole.log(attente(3600, 0));', solution: 'function attente(secondes, demandes) {\n  if (demandes === 0) { return null; }\n  return secondes / demandes;\n}\n\nconsole.log(attente(43200, 3150));\nconsole.log(attente(3600, 0));',
    attendu: { tests: [{ expression: 'attente(3600, 360)', vaut: 10, message: '3 600 secondes pour 360 demandes : une toutes les 10 secondes.' }, { expression: 'attente(3600, 0)', vaut: null, message: 'Sans demande restante, il faut renvoyer null.' }] }, bravo: 'Diviser par zéro donnerait Infinity en JavaScript : mieux vaut prévoir le cas.' }],
  questions: [
    { id: 'ventes', q: 'Pourquoi PokéBot revient-il voir d’anciennes annonces ?', choix: ['Parce que l’API ne donne pas les ventes terminées', 'Pour changer leur prix', 'Par erreur'], bonne: 0, explication: 'Il construit lui-même son historique de ventes.' },
    { id: 'unique', q: 'Quel est l’intérêt de faire passer toutes les demandes par une seule fonction ?', choix: ['Le compte est toujours juste', 'eBay l’exige', 'Cela double le quota'], bonne: 0, explication: 'Aucune tâche ne peut oublier de compter.' },
    { id: 'reserve', q: 'Pourquoi s’arrêter à 4 950 au lieu de 5 000 ?', choix: ['Par superstition', 'Pour garder des demandes aux recherches manuelles', 'Parce que le compteur est limité'], bonne: 1, explication: 'Sinon, les tâches automatiques pourraient tout prendre.' },
    { id: 'californie', q: 'Pourquoi PokéBot demande-t-il à eBay son propre décompte ?', choix: ['Pour obtenir plus de demandes', 'Parce que son compteur peut s’écarter du vrai', 'Pour remplir la base'], bonne: 1, explication: 'Un redémarrage ou une recherche à la main peut créer un écart.' },
    { id: 'lot', q: 'eBay refuse la lecture par vingt. Que fait le programme ?', choix: ['Il s’arrête', 'Il insiste sans fin', 'Il lit les annonces une par une'], bonne: 2, explication: 'Il a un plan de secours.' }
  ]
});
