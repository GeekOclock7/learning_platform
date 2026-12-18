COURS.registre.chapitre({
  id: 'taches', projet: 'pokebot', titre: 'Repérer les ventes tout seul',
  resume: 'Tu sauras comment une annonce devient une vente enregistrée, sans que personne ne clique.',
  notions: ['tache-de-fond', 'sql-trier', 'condition', 'surveillance', 'file-attente', 'scraping'],
  exemples: {
    'tache-de-fond': { section: 'beaucoup-de-petits-gestes', texte: 'une douzaine de tâches qui avancent à petits pas, jour et nuit.' },
    'sql-trier': { section: 'choisir-la-prochaine-annonce', texte: 'toujours relire celle qui attend depuis le plus longtemps.' },
    condition: { section: 'douter-avant-d-enregistrer', texte: 'une suite de contrôles avant d’accepter une vente.' },
    'surveillance': { section: 'le-chien-de-garde', texte: 'un programme qui s’arrête lui-même quand plus rien n’avance.' },
    'file-attente': { section: 'choisir-la-prochaine-annonce', texte: 'l’ordre de passage parmi 100 000 annonces.' },
    'scraping': { section: 'le-radar-de-restock', texte: 'lire le texte d’une page, et dire « inconnu » plutôt que de deviner.' }
  },
  html: String.raw`
<h2>Beaucoup de petits gestes</h2>
<pre>setInterval(healthTask('ebay-cards', scanNextEbayCard), EBAY_SCAN_EVERY_MS);
setInterval(healthTask('vinted-sales', checkVintedSales), VINTED_CHECK_EVERY_MS);</pre>
<p>Chaque tâche fait <b>une seule petite chose</b> à chaque passage : une carte, une page ou une annonce. Puis elle rend la main. Mille petits gestes espacés fatiguent moins une petite machine qu’un gros travail d’un coup.</p>
<p><code>healthTask</code> enveloppe chaque tâche, comme un carnet de bord. Elle note le dernier passage, sa durée et les erreurs. Une page du site, « Santé des tâches », affiche tout cela.</p>
<h2>La liste des tâches</h2>
<table><tr><th>Tâche</th><th>Rythme</th><th>Travail</th></tr><tr><td><code>catalogue</code></td><td>une fois par jour</td><td>nouvelles séries et cartes</td></tr><tr><td><code>ebay-cards</code>, <code>ebay-series</code>, <code>ebay-sweep</code></td><td>de 30 secondes à 2 min 30</td><td>repérer les annonces</td></tr><tr><td><code>ebay-checks</code></td><td>selon le budget</td><td>relire les annonces</td></tr><tr><td><code>vinted-watches</code></td><td>réveil toutes les 15 secondes</td><td>les alertes</td></tr><tr><td><code>vinted-cards</code></td><td>toutes les 5 minutes</td><td>nourrir l’historique</td></tr><tr><td><code>vinted-sales</code></td><td>toutes les 30 secondes</td><td>vérifier si une annonce est vendue</td></tr><tr><td><code>suivi</code></td><td>le matin</td><td>relever les prix</td></tr><tr><td><code>restock</code></td><td>réveil toutes les 30 secondes</td><td>les retours en stock</td></tr><tr><td><code>entretien</code></td><td>une fois par jour</td><td>le ménage de la base</td></tr></table><p>Un réveil régulier s’appelle un <b>tick</b>, comme le tic d’une horloge. Le plus souvent, la tâche regarde s’il y a du travail et se rendort aussitôt.</p><p>Chaque tâche a un <b>état</b> lisible sur le site : elle marche, attend, fait une pause, est en erreur ou bloquée. Cet état est gardé dans un fichier, pour survivre à un redémarrage.</p>
<h2>Ajouter ou mettre à jour</h2>
<p>Une annonce peut être vue dix fois. Une seule fonction s’en occupe : si l’annonce est nouvelle, elle l’ajoute ; sinon, elle la met à jour. On appelle cela un <b>upsert</b>, de l’anglais <i>update</i> et <i>insert</i>.</p>
<h2>La vie d’une annonce</h2>
<pre>            ┌──► sold      vendue
 active ────┼──► unsold    terminée sans vente
            ├──► gone      supprimée
            ├──► rejected  vente douteuse, écartée
            └──► expired   suivie trop longtemps</pre>
<p>Chaque annonce a un <b>statut</b>, qui ne peut changer que de ces façons. Dessiner ce schéma avant d’écrire le code évite beaucoup d’oublis.</p>
<h2>Choisir la prochaine annonce</h2>
<p>Plus de 100 000 annonces sont suivies, mais seules quelques milliers peuvent être relues par jour. Laquelle d’abord ? Les enchères qui viennent de finir, puis les annonces qui ont disparu des recherches, puis les cartes suivies de près. À égalité, celle qui attend depuis le plus longtemps. En SQL, cela donne cette idée :</p>
<pre>SELECT * FROM tracked_listings
WHERE status = 'active'
ORDER BY checked_at
LIMIT 1</pre>
<p>Une recherche montre jusqu’à 200 annonces pour une seule demande ; relire une annonce coûte une demande entière. PokéBot cherche donc largement pour repérer <b>ce qui a disparu</b>, et relit seulement ces candidates.</p>
<p>Une mesure a aussi montré que 69 % des annonces « disparues » réapparaissaient à la recherche suivante. Il attend maintenant une deuxième absence avant de les relire. Mesurer a évité deux tiers de demandes inutiles.</p>
<h2>Le balayage, en détail</h2>
<ol><li>Parcourir une série entière, 200 annonces par page, et noter la date sur chacune.</li><li>À la fin, marquer celles qu’on avait vues la fois d’avant, et plus maintenant.</li><li>Les relire seulement si une deuxième absence le confirme, ou après 30 heures.</li></ol><p>Deux garde-fous protègent le résultat. Si le parcours est incomplet, ou si le nombre d’annonces chute d’un coup de plus de 30 %, rien n’est marqué. Une telle chute vient sans doute du service, pas des vendeurs. Et si une série dépasse 10 000 résultats, elle est découpée par tranches de prix.</p>
<h2>Vendue, ou seulement retirée ?</h2>
<table><tr><th>Ce que dit eBay</th><th>Décision</th></tr><tr><td>épuisée, avec des exemplaires vendus</td><td>vente</td></tr><tr><td>épuisée, sans exemplaire vendu</td><td>terminée sans vente</td></tr><tr><td>encore en ligne, mais plus d’exemplaires vendus qu’avant</td><td>vente d’un exemplaire</td></tr><tr><td>page introuvable</td><td>annonce supprimée</td></tr></table><p>Une <b>enchère</b> a un piège. Son prix monte surtout dans les dernières minutes. Si le dernier prix connu date de plus de 6 heures avant la fin, ce n’est pas le prix de vente. La vente est donc écartée, avec la raison « prix final non confirmé ».</p><p>Vinted ne donne pas de quantité. PokéBot cherche le badge « Vendu ». Si l’achat est impossible sans ce badge, il attend 24 heures avant de conclure. Il relit aussi le prix juste avant d’enregistrer : une carte vendue 100 euros avait un jour été notée à 170, son ancien prix.</p>
<h2>Douter avant d’enregistrer</h2>
<p>Une mauvaise vente fausse la cote. Avant d’accepter, une fonction pose plusieurs questions et renvoie la raison du refus, ou <code>null</code> si tout va bien : la carte est-elle gradée ? est-elle en français ? le numéro correspond-il ? la photo ressemble-t-elle ?</p>
<p>Une vente refusée n’est pas effacée. Elle garde la raison du refus, et tu peux la réintégrer. <b>L’humain a le dernier mot.</b></p>
<h2>Des indices qui se complètent</h2>
<p>La photo seule ne décide pas. Si elle ressemble à moins de 30 %, la vente est écartée, <b>sauf</b> si le titre porte le numéro complet exact et que le prix est plausible. Un prix deux fois plus haut que d’habitude, sans mention de la langue, est écarté aussi. Chaque règle vient d’une vraie erreur.</p>
<h2>Le chien de garde</h2>
<p>Si aucune tâche eBay n’aboutit pendant 15 minutes alors qu’il reste du budget, le programme considère qu’il est bloqué et s’arrête de lui-même. Le système le relance aussitôt. On appelle ce surveillant un <i>watchdog</i>, « chien de garde ».</p>
<h2>Mesurer sa propre précision</h2>
<p>Chaque nuit, PokéBot compare ses cotes aux ventes récentes et note l’écart. Sans cette mesure, impossible de savoir si un changement améliore le calcul ou l’abîme.</p>
<h2>Le radar de restock</h2>
<p>Le radar surveille des pages de boutiques pour repérer le retour en stock d’un produit scellé. Il n’a pas de règle par boutique : il lit le texte visible de la page et cherche des tournures de rupture courantes.</p><pre>const RESTOCK_OUT_OF_STOCK_PHRASES = [
  'rupture de stock', 'indisponible', 'actuellement indisponible', 'épuisé', …</pre><p>Si la page ressemble à un blocage anti-robot, il répond « inconnu », jamais « en stock » : la page ne dit rien du stock, et annoncer un retour serait une fausse alerte. Il ne fait que lire et prévenir sur Discord : aucun achat automatique.</p>
<h2>Le suivi à heure fixe</h2>
<p>Le serveur ne connaît que des intervalles. Pour lancer le suivi d’une carte « à 8 h », il regarde <b>chaque minute</b> si l’heure actuelle est celle demandée :</p><pre>setInterval(async () =&gt; {
  const now = new Date();
  const aLancer = suivis.filter(item =&gt;
    now.getHours() === item.hour &amp;&amp; now.getMinutes() === (item.minute ?? 0) &amp;&amp;
    !(item.lastRun &amp;&amp; new Date(item.lastRun) &gt; new Date(now - 30 * 60000)));
  …
}, 60000);</pre><p><code>lastRun</code> empêche de lancer la même carte deux fois dans la même demi-heure. Si le serveur est arrêté à l’heure prévue, le suivi n’est pas rattrapé : la minute est passée.</p>`,
  ateliers: [{ id: 'refus', type: 'javascript', titre: 'Écrire les contrôles', consigne: '<p>Complète <code>raisonRefus</code>. Renvoie <code>"gradée"</code> si <code>vente.gradee</code> est vrai, <code>"langue"</code> si <code>vente.langue</code> n’est pas <code>"fr"</code>, et <code>null</code> si tout va bien. (Version simplifiée.)</p>', indice: 'Deux conditions, l’une après l’autre, puis <code>return null;</code>. « N’est pas égal » s’écrit <code>!==</code>.',
    depart: 'function raisonRefus(vente) {\n  return null;\n}\n\nconsole.log(raisonRefus({ gradee: true, langue: "fr" }));\nconsole.log(raisonRefus({ gradee: false, langue: "it" }));\nconsole.log(raisonRefus({ gradee: false, langue: "fr" }));', solution: 'function raisonRefus(vente) {\n  if (vente.gradee) { return "gradée"; }\n  if (vente.langue !== "fr") { return "langue"; }\n  return null;\n}\n\nconsole.log(raisonRefus({ gradee: true, langue: "fr" }));\nconsole.log(raisonRefus({ gradee: false, langue: "it" }));\nconsole.log(raisonRefus({ gradee: false, langue: "fr" }));',
    attendu: { tests: [{ expression: 'raisonRefus({ gradee: true, langue: "fr" })', vaut: 'gradée', message: 'Une carte gradée devrait être refusée.' }, { expression: 'raisonRefus({ gradee: false, langue: "it" })', vaut: 'langue', message: 'Une carte italienne devrait être refusée.' }, { expression: 'raisonRefus({ gradee: false, langue: "fr" })', vaut: null, message: 'Une vente correcte devrait être acceptée (null).' }] }, bravo: 'Renvoyer une raison plutôt que « non » permet de comprendre et de corriger.' }],
  questions: [
    { id: 'petit', q: 'Pourquoi une tâche ne traite-t-elle qu’une annonce à la fois ?', choix: ['Pour ne pas bloquer le site', 'Parce que la base est vide', 'Pour faire durer'], bonne: 0, explication: 'Elle rend vite la main, et les visiteurs sont servis entre deux passages.' },
    { id: 'raison', q: 'Pourquoi garder la raison d’un refus ?', choix: ['Pour pouvoir vérifier et corriger une erreur', 'Pour remplir la base', 'Pour prévenir le vendeur'], bonne: 0, explication: 'Sans elle, impossible de savoir pourquoi une vente manque.' },
    { id: 'mesure', q: 'Qu’a appris la mesure des annonces « disparues » ?', choix: ['Qu’elles étaient toutes vendues', 'Que beaucoup réapparaissaient', 'Qu’eBay était en panne'], bonne: 1, explication: 'Attendre une confirmation économise des demandes.' },
    { id: 'balayage', q: 'Le nombre d’annonces d’une série chute de moitié en une heure. Que fait PokéBot ?', choix: ['Il note des milliers de ventes', 'Il ne marque rien : la chute est suspecte', 'Il efface la série'], bonne: 1, explication: 'Une telle chute vient sans doute d’un problème du service.' },
    { id: 'enchere', q: 'Pourquoi écarter une enchère dont le dernier prix connu est ancien ?', choix: ['Elle est illégale', 'Elle est trop chère', 'Son vrai prix final est inconnu'], bonne: 2, explication: 'Les enchères montent surtout à la fin.' },
    { id: 'reserve', q: 'Une annonce Vinted où l’achat est impossible peut être seulement réservée.', vf: true, explication: 'D’où l’attente de 24 heures.' },
    { id: 'radar-captcha', q: 'Que répond le radar devant une page anti-robot ?', choix: ['En stock', 'Inconnu', 'Rupture'], bonne: 1, explication: 'La page ne dit rien du stock.' },
    { id: 'radar-achat', q: 'Le radar achète le produit dès son retour.', vf: false, explication: 'Il lit et prévient, c’est tout.' },
    { id: 'suivi-minute', q: 'Comment un intervalle d’une minute lance-t-il une tâche « à 8 h » ?', choix: ['Il compare chaque minute l’heure actuelle à l’heure demandée', 'Il attend 8 heures', 'Il demande à Windows'], bonne: 0, explication: 'C’est un rendez-vous vérifié minute par minute.' },
    { id: 'suivi-lastrun', q: 'À quoi sert <code>lastRun</code> ?', choix: ['À compter les ventes', 'À rattraper une heure manquée', 'À ne pas relancer la même carte deux fois de suite'], bonne: 2, explication: 'Il note le dernier lancement.' }
  ]
});
