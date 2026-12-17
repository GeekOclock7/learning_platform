COURS.registre.chapitre({
  id: 'taches', projet: 'pokebot', titre: 'Repérer les ventes tout seul',
  resume: 'Tu sauras comment une annonce devient une vente enregistrée, sans que personne ne clique.',
  notions: ['tache-de-fond', 'sql-trier', 'condition'],
  exemples: {
    'tache-de-fond': { section: 'beaucoup-de-petits-gestes', texte: 'une douzaine de tâches qui avancent à petits pas, jour et nuit.' },
    'sql-trier': { section: 'choisir-la-prochaine-annonce', texte: 'toujours relire celle qui attend depuis le plus longtemps.' },
    condition: { section: 'douter-avant-d-enregistrer', texte: 'une suite de contrôles avant d’accepter une vente.' }
  },
  html: String.raw`
<h2>Beaucoup de petits gestes</h2>
<pre>setInterval(healthTask('ebay-cards', scanNextEbayCard), EBAY_SCAN_EVERY_MS);
setInterval(healthTask('vinted-sales', checkVintedSales), VINTED_CHECK_EVERY_MS);</pre>
<p>Chaque tâche fait <b>une seule petite chose</b> à chaque passage : une carte, une page ou une annonce. Puis elle rend la main. Mille petits gestes espacés fatiguent moins une petite machine qu’un gros travail d’un coup.</p>
<p><code>healthTask</code> enveloppe chaque tâche, comme un carnet de bord. Elle note le dernier passage, sa durée et les erreurs. Une page du site, « Santé des tâches », affiche tout cela.</p>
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
<h2>Douter avant d’enregistrer</h2>
<p>Une mauvaise vente fausse la cote. Avant d’accepter, une fonction pose plusieurs questions et renvoie la raison du refus, ou <code>null</code> si tout va bien : la carte est-elle gradée ? est-elle en français ? le numéro correspond-il ? la photo ressemble-t-elle ?</p>
<p>Une vente refusée n’est pas effacée. Elle garde la raison du refus, et tu peux la réintégrer. <b>L’humain a le dernier mot.</b></p>
<h2>Le chien de garde</h2>
<p>Si aucune tâche eBay n’aboutit pendant 15 minutes alors qu’il reste du budget, le programme considère qu’il est bloqué et s’arrête de lui-même. Le système le relance aussitôt. On appelle ce surveillant un <i>watchdog</i>, « chien de garde ».</p>`,
  ateliers: [{ id: 'refus', type: 'javascript', titre: 'Écrire les contrôles', consigne: '<p>Complète <code>raisonRefus</code>. Renvoie <code>"gradée"</code> si <code>vente.gradee</code> est vrai, <code>"langue"</code> si <code>vente.langue</code> n’est pas <code>"fr"</code>, et <code>null</code> si tout va bien. (Version simplifiée.)</p>', indice: 'Deux conditions, l’une après l’autre, puis <code>return null;</code>. « N’est pas égal » s’écrit <code>!==</code>.',
    depart: 'function raisonRefus(vente) {\n  return null;\n}\n\nconsole.log(raisonRefus({ gradee: true, langue: "fr" }));\nconsole.log(raisonRefus({ gradee: false, langue: "it" }));\nconsole.log(raisonRefus({ gradee: false, langue: "fr" }));', solution: 'function raisonRefus(vente) {\n  if (vente.gradee) { return "gradée"; }\n  if (vente.langue !== "fr") { return "langue"; }\n  return null;\n}\n\nconsole.log(raisonRefus({ gradee: true, langue: "fr" }));\nconsole.log(raisonRefus({ gradee: false, langue: "it" }));\nconsole.log(raisonRefus({ gradee: false, langue: "fr" }));',
    attendu: { tests: [{ expression: 'raisonRefus({ gradee: true, langue: "fr" })', vaut: 'gradée', message: 'Une carte gradée devrait être refusée.' }, { expression: 'raisonRefus({ gradee: false, langue: "it" })', vaut: 'langue', message: 'Une carte italienne devrait être refusée.' }, { expression: 'raisonRefus({ gradee: false, langue: "fr" })', vaut: null, message: 'Une vente correcte devrait être acceptée (null).' }] }, bravo: 'Renvoyer une raison plutôt que « non » permet de comprendre et de corriger.' }],
  questions: [
    { id: 'petit', q: 'Pourquoi une tâche ne traite-t-elle qu’une annonce à la fois ?', choix: ['Pour ne pas bloquer le site', 'Parce que la base est vide', 'Pour faire durer'], bonne: 0, explication: 'Elle rend vite la main, et les visiteurs sont servis entre deux passages.' },
    { id: 'raison', q: 'Pourquoi garder la raison d’un refus ?', choix: ['Pour pouvoir vérifier et corriger une erreur', 'Pour remplir la base', 'Pour prévenir le vendeur'], bonne: 0, explication: 'Sans elle, impossible de savoir pourquoi une vente manque.' },
    { id: 'mesure', q: 'Qu’a appris la mesure des annonces « disparues » ?', choix: ['Qu’elles étaient toutes vendues', 'Que beaucoup réapparaissaient', 'Qu’eBay était en panne'], bonne: 1, explication: 'Attendre une confirmation économise des demandes.' }
  ]
});
