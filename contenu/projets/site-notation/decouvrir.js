COURS.registre.chapitre({
  id: 'decouvrir', projet: 'site-notation', titre: 'Classer, comparer, découvrir',
  resume: 'Tu sauras montrer les mêmes notes de plusieurs façons, sans les déformer.',
  notions: ['sql-trier', 'adresse-web', 'seo', 'mediane', 'map-set', 'injection'],
  exemples: {
    'sql-trier': { section: 'plusieurs-facons-de-classer', texte: 'quatre classements à partir des mêmes lignes.' },
    'adresse-web': { section: 'un-classement-qui-se-partage', texte: 'tes préférences, écrites dans le lien.' },
    'seo': { section: 'une-seule-adresse-par-comparaison', texte: 'deux jeux, dans n’importe quel ordre, une seule page.' },
    'mediane': { section: 'dire-quand-c-est-trop-serre', texte: 'un écart minuscule annoncé comme une égalité.' },
    'map-set': { section: 'les-statistiques-et-la-vitrine', texte: 'une Map pour regrouper les notes, un Set contre les doublons.' },
    'injection': { section: 'la-recherche-du-site', texte: 'les jokers de LIKE échappés, et un surlignage sans HTML brut.' }
  },
  html: String.raw`
<h2>Plusieurs façons de classer</h2>
<ul><li>par note finale ;</li>
<li>par coup de cœur ;</li>
<li>par note des joueurs ;</li>
<li>par <b>écart</b> entre les testeurs et les joueurs, pour trouver les jeux qui divisent.</li></ul>
<p>D’autres pages montrent les meilleurs jeux pour une seule qualité, comme la bande-son. Les notes sont les mêmes, seule la question change.</p>
<h2>Un classement qui se partage</h2>
<p>En mode « Perso », tu donnes à chaque catégorie un poids de 0 à 3. Un poids de 0 l’ignore, un poids de 3 la fait compter triple. La note devient une <b>moyenne pondérée</b> : on multiplie chaque note par son poids, on additionne, puis on divise par la somme des poids.</p>
<p>Ces poids sont dans l’adresse. Il suffit d’envoyer le lien pour partager <b>ta</b> façon de juger, sans compte ni enregistrement.</p>
<h2>Une seule adresse par comparaison</h2>
<p>Comparer le jeu 7 et le jeu 3, ou le 3 et le 7, donne la même page. Le site range donc toujours le plus petit numéro d’abord. Les moteurs de recherche ne voient pas deux pages identiques.</p>
<h2>Dire quand c’est trop serré</h2>
<p>La comparaison compte qui gagne dans chaque catégorie. Entre 7,81 et 7,83, annoncer un vainqueur serait ridicule. Sous un écart de 0,05, le site dit « égalité ».</p>
<h2>Montrer aussi ce qui n’a pas plu</h2>
<p>Une page liste les jeux abandonnés, avec la raison donnée par le testeur. Une autre explique la méthode et le sens de chaque note. Dire comment on juge, et ce qu’on n’a pas fini, rend le reste plus crédible.</p>
<p>Le profil d’un membre n’est public que s’il l’a choisi, et les moteurs de recherche ne l’affichent jamais.</p>
<h2>Les statistiques et la vitrine</h2>
<p>La page de statistiques calcule tout à partir des tests publiés. Une <code>Map</code> associe chaque genre, console ou année à la liste de ses notes ; on trie par nombre de tests, puis par moyenne. Un test sans note finale est sauté, pour ne pas fausser les moyennes. Un jeu à plusieurs genres compte dans chacun.</p><p>La <b>vitrine</b> de l’accueil est une liste d’au plus cinq jeux choisis, rangée en JSON dans la table des réglages, sans doublon grâce à un <code>Set</code>. Un jeu qui n’a plus de test publié en sort tout seul.</p>
<h2>La recherche du site</h2>
<p>La recherche démarre à partir de 2 caractères, et coupe la saisie à 100. Tout est comparé sans accents ni majuscules, pour que « reflexion » trouve « Réflexion ». Les résultats dont le titre correspond passent en premier, puis par note. Le mot trouvé est surligné en découpant le texte, sans jamais insérer de HTML brut.</p><p>Dans le catalogue, la recherche se fait en SQL avec <code>LIKE</code>, en <b>échappant</b> ses jokers <code>%</code> et <code>_</code> : sinon, chercher « 100% » trouverait n’importe quel titre contenant « 100 ». Le formulaire est un simple <code>GET</code> : l’adresse des résultats se copie, et le bouton Retour marche.</p>`,
  ateliers: [
    { id: 'exercice-poids', type: 'javascript', titre: 'Une moyenne pondérée', consigne: '<p>Complète <code>ponderee</code> : multiplie chaque note par son poids, additionne, puis divise par la somme des poids. Si tous les poids valent 0, renvoie <code>null</code>.</p>', indice: 'Dans la boucle : <code>total = total + notes[nom] * poids[nom]; somme = somme + poids[nom];</code>. À la fin : <code>return somme === 0 ? null : total / somme;</code>', depart: 'function ponderee(notes, poids) {\n  let total = 0, somme = 0;\n  for (const nom of Object.keys(notes)) {\n    // À compléter\n  }\n  return total;\n}\n\nconsole.log(ponderee({ histoire: 9, graphismes: 5 }, { histoire: 3, graphismes: 1 }));', solution: 'function ponderee(notes, poids) {\n  let total = 0, somme = 0;\n  for (const nom of Object.keys(notes)) {\n    total = total + notes[nom] * poids[nom];\n    somme = somme + poids[nom];\n  }\n  return somme === 0 ? null : total / somme;\n}\n\nconsole.log(ponderee({ histoire: 9, graphismes: 5 }, { histoire: 3, graphismes: 1 }));', attendu: { tests: [{ expression: 'ponderee({ histoire: 9, graphismes: 5 }, { histoire: 3, graphismes: 1 })', vaut: 8, message: '(9 × 3 + 5 × 1) / 4 devrait donner 8.' }, { expression: 'ponderee({ histoire: 9, graphismes: 5 }, { histoire: 1, graphismes: 1 })', vaut: 7, message: 'Avec des poids égaux, on retrouve la moyenne : 7.' }, { expression: 'ponderee({ histoire: 9 }, { histoire: 0 })', vaut: null, message: 'Sans aucun poids, il n’y a pas de note.' }] } }
  ],
  questions: [
    { id: 'poids', q: 'Que se passe-t-il avec un poids de 0 ?', choix: ['La catégorie est ignorée', 'Le jeu a zéro', 'La page s’arrête'], bonne: 0, explication: 'Elle ne compte ni dans le total, ni dans la somme des poids.' },
    { id: 'ordre', q: 'Pourquoi ranger toujours le plus petit numéro d’abord dans une comparaison ?', choix: ['C’est plus joli', 'Pour n’avoir qu’une adresse par comparaison', 'Pour favoriser les vieux jeux'], bonne: 1, explication: 'Les moteurs de recherche voient alors une seule page.' },
    { id: 'egalite', q: 'Un écart minuscule est annoncé comme une égalité.', vf: true, explication: 'Désigner un vainqueur serait trompeur.' },
    { id: 'stats-null', q: 'Pourquoi sauter les tests sans note finale ?', choix: ['Ils sont trop récents', 'Ils fausseraient les moyennes', 'Ils sont privés'], bonne: 1, explication: 'Une note absente n’est pas un zéro.' },
    { id: 'stats-genres', q: 'Un jeu « action » et « aventure » compte-t-il dans les deux genres ?', choix: ['Oui, une fois dans chacun', 'Non, seulement le premier', 'Non, il est exclu'], bonne: 0, explication: 'Chaque genre a sa liste de notes.' },
    { id: 'recherche-like', q: 'Que se passerait-il sans échapper <code>%</code> dans <code>LIKE</code> ?', choix: ['La base planterait', 'Rien', '« 100% » trouverait tout titre contenant « 100 »'], bonne: 2, explication: '<code>%</code> veut dire « n’importe quoi ».' },
    { id: 'recherche-get', q: 'Pourquoi un formulaire en <code>GET</code> ?', choix: ['L’adresse des résultats se partage, et Retour marche', 'C’est plus sûr pour un mot de passe', 'C’est obligatoire'], bonne: 0, explication: 'La recherche est dans l’adresse.' }
  ]
});
