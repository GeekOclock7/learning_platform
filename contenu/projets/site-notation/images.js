COURS.registre.chapitre({
  id: 'images', projet: 'site-notation', titre: 'Jaquettes et captures d’écran',
  resume: 'Tu sauras mêler des images venues d’un service et des fichiers envoyés par des personnes.',
  notions: ['recevoir-fichiers', 'cache', 'accessibilite', 'validation'],
  exemples: {
    'recevoir-fichiers': { section: 'reconnaitre-une-vraie-image', texte: 'un format deviné au contenu, jamais au nom.' },
    'cache': { section: 'deux-origines', texte: 'des images demandées une seule fois au catalogue.' },
    'accessibilite': { section: 'regarder-sans-souris', texte: 'une galerie qui répond aux flèches du clavier.' },
    'validation': { section: 'une-video-un-seul-site', texte: 'un lien reconstruit plutôt que recopié.' }
  },
  html: String.raw`
<h2>Deux origines</h2>
<table><tr><th>Origine</th><th>Ce que garde le site</th></tr>
<tr><td>le catalogue de jeux</td><td>le numéro de l’image, demandé une seule fois</td></tr>
<tr><td>un testeur</td><td>le fichier lui-même, sous un nom tiré au hasard</td></tr></table>
<p>Le reste du site n’a pas à connaître la différence. Un même type décrit les deux cas, et une fonction vérifie que chaque image a bien l’une de ces formes.</p>
<h2>Reconnaître une vraie image</h2>
<p>Un fichier envoyé passe quatre contrôles : la taille, le format lu dans ses premiers octets, un nouveau nom, puis le droit de le voir. Seuls trois formats sont acceptés : JPEG, PNG et WebP.</p>
<p>Les fichiers sont rangés à côté de la base. Ils sont ainsi sauvegardés avec elle : une base restaurée sans ses images serait à moitié vide.</p>
<h2>Une image pas encore publique</h2>
<p>Un testeur prépare un test avec dix captures. Si quelqu’un devine l’adresse d’une image, doit-il la voir ? Non. La route qui sert les images vérifie que le jeu ou l’article correspondant est <b>publié</b>. Protéger la page sans protéger ses images serait une porte à moitié fermée.</p>
<h2>Une vidéo, un seul site</h2>
<p>Un test peut avoir une vidéo. Le site n’accepte que YouTube. Il n’affiche pas l’adresse reçue : il en extrait l’identifiant, puis <b>reconstruit</b> une adresse propre.</p>
<p>Même avec un lien bizarre, le résultat ne peut être qu’une vidéo YouTube, ou rien. Reconstruire est souvent plus sûr que nettoyer.</p>
<h2>Regarder sans souris</h2>
<p>La galerie s’ouvre au clic. Les flèches du clavier passent d’une image à l’autre, Échap la ferme, et le doigt la fait glisser sur un téléphone.</p>`,
  ateliers: [
    { id: 'exercice-video', type: 'javascript', titre: 'Reconstruire une adresse', consigne: '<p>Complète <code>adresseVideo</code> : elle extrait l’identifiant de <b>11 signes</b> placé après <code>v=</code>, puis renvoie <code>https://www.youtube.com/watch?v=</code> suivi de cet identifiant. Sans identifiant, elle renvoie <code>null</code>.</p>', indice: '<code>return m ? "https://www.youtube.com/watch?v=" + m[1] : null;</code>', depart: 'function adresseVideo(lien) {\n  const m = lien.match(/^https:\\/\\/www\\.youtube\\.com\\/watch\\?.*v=([A-Za-z0-9_-]{11})/);\n  return lien;\n}\n\nconsole.log(adresseVideo("https://www.youtube.com/watch?v=abcdefghijk&suivi=123"));', solution: 'function adresseVideo(lien) {\n  const m = lien.match(/^https:\\/\\/www\\.youtube\\.com\\/watch\\?.*v=([A-Za-z0-9_-]{11})/);\n  return m ? "https://www.youtube.com/watch?v=" + m[1] : null;\n}\n\nconsole.log(adresseVideo("https://www.youtube.com/watch?v=abcdefghijk&suivi=123"));', attendu: { tests: [{ expression: 'adresseVideo("https://www.youtube.com/watch?v=abcdefghijk&suivi=123")', vaut: 'https://www.youtube.com/watch?v=abcdefghijk', message: 'L’adresse devrait être reconstruite, sans ce qui suit.' }, { expression: 'adresseVideo("https://autre-site.example/watch?v=abcdefghijk")', vaut: null, message: 'Un autre site doit être refusé.' }] } }
  ],
  questions: [
    { id: 'deux', q: 'Comment le site reconnaît-il un PNG ?', choix: ['Par son nom', 'Par ses premiers octets', 'Par sa taille'], bonne: 1, explication: 'Un nom se change en une seconde.' },
    { id: 'nom', q: 'Pourquoi vérifier que le jeu est publié avant d’envoyer une image ?', choix: ['Pour ne pas montrer un travail en préparation', 'Pour aller plus vite', 'Pour compter les images'], bonne: 0, explication: 'L’adresse d’une image peut se deviner ou se partager.' },
    { id: 'video', q: 'Que fait le site d’un lien YouTube ?', choix: ['Il l’affiche tel quel', 'Il le traduit', 'Il en extrait l’identifiant et refait l’adresse'], bonne: 2, explication: 'Rien d’inattendu ne peut alors passer.' }
  ]
});
