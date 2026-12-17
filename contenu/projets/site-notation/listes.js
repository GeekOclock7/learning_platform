COURS.registre.chapitre({
  id: 'listes', projet: 'site-notation', titre: 'Les listes et le journal de jeu',
  resume: 'Tu sauras ranger un jeu dans une liste, la partager, et protéger les réponses de chacun.',
  notions: ['relier-tables', 'jeton-signe', 'dates-fuseaux', 'donnees-personnelles'],
  exemples: {
    'relier-tables': { section: 'une-cle-faite-de-trois-colonnes', texte: 'un doublon rendu impossible par la base.' },
    'jeton-signe': { section: 'partager-par-un-lien', texte: 'l’autre solution : un numéro tiré au hasard et gardé en base.' },
    'dates-fuseaux': { section: 'une-date-de-fin', texte: 'un 31 février refusé.' },
    'donnees-personnelles': { section: 'ne-pas-devoiler-une-reponse', texte: 'une moyenne cachée tant qu’elle vient de trop peu de monde.' }
  },
  html: String.raw`
<h2>Un jeu, un état</h2>
<p>Chaque membre a quatre listes d’état : « À faire », « En cours », « Finis », « Abandonnés ». Un jeu n’est que dans <b>une</b> seule à la fois. Une cinquième, « Favoris », est indépendante.</p>
<p>Quand on range un jeu dans « Finis », il faut donc le retirer des trois autres. Voici la vraie fonction :</p>
<pre>export function listsToClear(list: UserList): StatusList[] {
  return isStatusList(list) ? STATUS_LISTS.filter((l) =&gt; l !== list) : [];
}</pre>
<p>« Si c’est une liste d’état, renvoie toutes les autres ; sinon, rien. » Les favoris ne vident aucune liste.</p>
<h2>Une clé faite de trois colonnes</h2>
<p>La table des listes n’a pas de numéro par ligne. Sa clé primaire réunit <b>trois</b> colonnes : le membre, la liste et le jeu. La base refuse donc deux fois le même jeu dans la même liste de la même personne. On parle de <b>clé composée</b>.</p>
<h2>Partager par un lien</h2>
<p>Un membre peut partager une liste. Le site crée un lien avec une suite de signes tirée au hasard, assez longue pour être impossible à deviner. Seules les personnes qui ont le lien voient la liste.</p>
<p>Ce numéro est gardé en base, au lieu d’être signé. L’avantage : arrêter le partage efface le numéro, et le lien ne mène plus nulle part.</p>
<h2>Une date de fin</h2>
<p>Dans « Finis », on peut noter une date, une durée et une plateforme. Le site refuse une date impossible, comme le 31 février, ou une date dans le futur. Ces réponses servent au bilan de l’année : jeux finis par mois, genres préférés.</p>
<h2>Ne pas dévoiler une réponse</h2>
<p>La fiche d’un jeu montre la durée moyenne pour le finir. Mais si une seule personne a répondu, la « moyenne » est <b>sa</b> réponse. Le site attend donc au moins trois réponses.</p>
<p>C’est une règle utile partout : un chiffre calculé sur trop peu de monde peut révéler quelqu’un.</p>
<h2>Voter pour le prochain test</h2>
<p>Chaque membre a trois votes pour les jeux à tester. Le classement compte les voix, puis, en cas d’égalité, donne la priorité au jeu proposé depuis le plus longtemps. Sans cette deuxième règle, l’ordre pourrait changer à chaque visite.</p>`,
  ateliers: [
    { id: 'ranger', type: 'javascript', titre: 'Un seul état à la fois', consigne: '<p>Version simplifiée pour le cours. <code>ranger</code> doit retirer le jeu des autres listes d’état avant de l’ajouter à la bonne.</p>', indice: 'Dans la boucle, garde les autres jeux : <code>listes[nom] = listes[nom].filter(j =&gt; j !== jeu);</code>. Puis ajoute le jeu avec <code>push</code>.', depart: 'const listes = { aFaire: ["Petit Phare"], enCours: [], finis: [] };\n\nfunction ranger(jeu, liste) {\n  for (const nom of Object.keys(listes)) {\n    // Retire le jeu de cette liste\n  }\n  listes[liste].push(jeu);\n}\n\nranger("Petit Phare", "enCours");\nconsole.log(listes);', solution: 'const listes = { aFaire: ["Petit Phare"], enCours: [], finis: [] };\n\nfunction ranger(jeu, liste) {\n  for (const nom of Object.keys(listes)) {\n    listes[nom] = listes[nom].filter(j => j !== jeu);\n  }\n  listes[liste].push(jeu);\n}\n\nranger("Petit Phare", "enCours");\nconsole.log(listes);', attendu: { tests: [{ expression: 'listes.aFaire.length', vaut: 0, message: 'Le jeu devrait avoir quitté « À faire ».' }, { expression: 'listes.enCours.join()', vaut: 'Petit Phare', message: 'Le jeu devrait être dans « En cours », une seule fois.' }, { expression: '(() => { ranger("Petit Phare", "finis"); ranger("Petit Phare", "finis"); return listes.finis.length; })()', vaut: 1, message: 'Ranger deux fois le même jeu ne doit pas créer de doublon.' }] } }
  ],
  questions: [
    { id: 'deux', q: 'Que fait le site quand un jeu passe dans « Finis » ?', choix: ['Il le garde aussi dans « En cours »', 'Il le retire des autres listes d’état', 'Il le supprime'], bonne: 1, explication: 'Un jeu n’a qu’un état à la fois.' },
    { id: 'lien', q: 'Comment annuler un lien de partage ?', choix: ['On efface son numéro dans la base', 'On attend un an', 'On change de pseudo'], bonne: 0, explication: 'Le lien ne correspond alors plus à rien.' },
    { id: 'trois', q: 'Pourquoi attendre trois réponses avant d’afficher une moyenne ?', choix: ['Pour ne pas dévoiler la réponse d’une personne', 'Pour remplir la page', 'Parce que le calcul est difficile'], bonne: 0, explication: 'Avec une seule réponse, la moyenne est cette réponse.' }
  ]
});
