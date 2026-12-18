COURS.registre.chapitre({
  id: 'assistant', projet: 'site-notation', titre: 'L’assistant d’écriture',
  resume: 'Tu sauras comment une IA installée sur un PC aide un site placé ailleurs.',
  notions: ['ia-locale', 'proxy-tunnel', 'file-attente', 'consignes-ia'],
  exemples: {
    'ia-locale': { section: 'une-ia-a-la-maison', texte: 'un modèle qui tourne sur l’ordinateur de l’administrateur.' },
    'proxy-tunnel': { section: 'un-pont-entre-le-pc-et-le-serveur', texte: 'un tunnel ouvert depuis la maison.' },
    'file-attente': { section: 'une-demande-a-la-fois', texte: 'une réponse « occupé » plutôt qu’un ordinateur figé.' },
    'consignes-ia': { section: 'les-outils-d-ecriture', texte: 'des consignes, des exemples de ton, et une température par tâche.' }
  },
  html: String.raw`
<h2>Une IA à la maison</h2>
<p>L’administrateur peut demander de l’aide pour écrire : reformuler, résumer, corriger. Le modèle de langage tourne avec Ollama sur <b>son</b> ordinateur, qui a une bonne carte graphique. Il n’y a rien à payer à chaque demande, et les textes ne partent pas chez une autre entreprise.</p>
<h2>Un pont entre le PC et le serveur</h2>
<p>Le site est sur un serveur loué, l’IA sur le PC. Comment se parlent-ils ? Le PC ouvre lui-même un <b>tunnel SSH</b> vers le serveur. Le serveur peut alors joindre l’IA comme si elle était sur place.</p>
<pre>navigateur ──► serveur du site ──► tunnel ──► PC : modèle</pre>
<p>Rien n’est ouvert sur Internet, et seul l’administrateur peut utiliser cette fonction. Si le PC est en veille, le tunnel se reconnecte tout seul à son réveil.</p>
<h2>Une demande à la fois</h2>
<p>Une carte graphique qui traite deux longs textes ensemble ralentit les deux. Pendant une réponse, une nouvelle demande reçoit un message clair : « l’assistant est déjà en train d’écrire ».</p>
<h2>Cent secondes de silence</h2>
<p>Les longs textes échouaient toujours au même moment. L’intermédiaire qui relie les visiteurs au site coupe une demande restée <b>100 secondes</b> sans aucune réponse. L’IA, elle, réfléchissait encore.</p>
<p>Solution : envoyer la réponse au fur et à mesure. Le premier mot part vite, puis les autres suivent. La connexion n’est plus jamais silencieuse, et on voit le texte s’écrire.</p>
<p>Encore un indice à retenir : une panne qui arrive toujours après la <b>même durée</b> vient souvent d’une limite de temps.</p>
<h2>Si le PC est éteint</h2>
<p>L’assistant répond qu’il est indisponible, et tout le reste du site marche. Personne d’autre ne s’en aperçoit. Et dans tous les cas, une personne relit avant de publier.</p>
<h2>Les outils d’écriture</h2>
<ul><li><b>Vérifier le français</b> : le texte part au correcteur seulement au clic. Si le texte a été modifié à la main entre-temps, la liste des fautes est retirée : leurs positions ne sont plus fiables.</li><li><b>Traductions manquantes</b> : un encart compte les jeux sans résumé anglais et propose de les traduire d’un coup. Il disparaît quand il n’y en a plus.</li><li><b>Assistant d’écriture</b> : la proposition du modèle s’affiche à part. Rien ne change tant que l’administrateur ne clique pas sur « Utiliser », et rien n’est publié sans lui.</li></ul><p>Les consignes du modèle suivent des règles simples : français soigné, « tu ne fais que proposer », « n’invente jamais de faits précis », pas de phrase d’introduction, et quelques verdicts publiés comme exemples de ton. Chaque tâche a sa température : 0,1 pour corriger, jusqu’à 0,7 pour un brouillon.</p><p>Le bouton « Noter » des cartes de jeux est un vrai formulaire : il marche même avant le chargement du JavaScript.</p>`,
  ateliers: [],
  questions: [
    { id: 'eteint', q: 'Le PC de l’administrateur est éteint. Que se passe-t-il ?', choix: ['Seul l’assistant est indisponible', 'Tout le site s’arrête', 'La base est perdue'], bonne: 0, explication: 'Cette aide est facultative.' },
    { id: 'flux', q: 'Pourquoi envoyer la réponse au fur et à mesure ?', choix: ['Pour la rendre plus juste', 'Pour que la connexion ne soit pas coupée', 'Pour la cacher'], bonne: 1, explication: 'Un silence trop long fait couper la demande.' },
    { id: 'relire', q: 'Un texte écrit avec l’aide de l’IA est relu par une personne.', vf: true, explication: 'Un modèle peut se tromper avec assurance.' },
    { id: 'outils-clic', q: 'Quand le texte part-il au correcteur ?', choix: ['Seulement au clic', 'À chaque lettre tapée', 'Chaque nuit'], bonne: 0, explication: 'Rien n’est envoyé sans le vouloir.' },
    { id: 'outils-temperature', q: 'Pourquoi une température de 0,1 pour corriger ?', choix: ['Pour plus d’imagination', 'Pour une sortie prévisible, sans initiative', 'Pour aller plus vite'], bonne: 1, explication: 'On veut corriger, pas réécrire.' },
    { id: 'outils-publier', q: 'L’assistant peut publier seul.', vf: false, explication: 'Sa proposition ne remplace le texte qu’après « Utiliser », puis l’enregistrement habituel.' }
  ]
});
