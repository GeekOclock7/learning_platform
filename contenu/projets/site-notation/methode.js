COURS.registre.chapitre({
  id: 'methode', projet: 'site-notation', titre: 'La méthode de travail',
  resume: 'Tu sauras organiser un projet pour pouvoir changer d’avis sans rien casser.',
  notions: ['git', 'historique-git', 'script', 'transaction', 'lire-code'],
  exemples: {
    'git': { section: 'ce-que-git-ne-voit-jamais', texte: 'une exception pour le modèle de réglages.' },
    'historique-git': { section: 'relire-avant-d-appliquer', texte: 'les lignes retirées et ajoutées, côte à côte.' },
    'script': { section: 'essayer-sans-risque', texte: 'un double-clic pour voir un nouveau style sur une copie.' },
    'transaction': { section: 'corriger-les-donnees-et-pouvoir-revenir', texte: 'des corrections faites toutes ensemble, ou pas du tout.' },
    'lire-code': { section: 'ecrire-le-pourquoi', texte: 'des commentaires qui donnent la raison, pas la traduction.' }
  },
  html: String.raw`
<h2>Ce que Git ne voit jamais</h2>
<pre>.env*
!.env.example
*.db
*.log
*.pem
*.key</pre>
<p>Les réglages secrets, les bases, les journaux et les clés restent hors du dépôt. La ligne avec <code>!</code> fait une exception pour le modèle, qui ne contient aucun secret : seuls quelques réglages sans danger, comme le port du serveur d’e-mails, y ont une valeur par défaut. Même un dépôt <b>privé</b> suit cette règle : il peut être partagé ou devenir public un jour.</p>
<h2>Relire avant d’appliquer</h2>
<p>Chaque changement se fait sur une branche. Les plus gros sont accompagnés d’un fichier <code>.diff</code> : les lignes retirées, les lignes ajoutées. On relit, on pose des questions, puis on accepte.</p>
<h2>Écrire le pourquoi</h2>
<p>Les commentaires du code expliquent rarement ce qu’il fait : le code le dit déjà. Ils donnent la <b>raison</b>. En voici un vrai :</p>
<pre>// Rangée dans le code plutôt qu’en base : elle change rarement et reste versionnée.</pre>
<p>Six mois plus tard, on sait que ce choix était voulu. Sans ce commentaire, quelqu’un aurait pu « corriger » ce qui n’était pas une erreur.</p>
<h2>Corriger les données, et pouvoir revenir</h2>
<p>Le nom d’une console était écrit de deux façons : « Playstation 3 » et « PlayStation 3 ». Une liste de corrections les réunit, une seule fois, au démarrage. Chacune est notée dans la base et peut être <b>annulée</b>.</p>
<p>Les cas douteux sont listés à part, et jamais corrigés d’office. « Rien n’est deviné », dit un commentaire du projet.</p>
<h2>Essayer sans risque</h2>
<p>Pour voir un nouveau style, un double-clic copie la base dans un dossier à part, dans les données locales de Windows, et lance le site sur un autre port. On peut tout casser : les vraies données ne sont pas là, et rien n’est en ligne.</p>
<h2>Ce que tu peux reprendre</h2>
<ul><li>Séparer les règles de l’affichage, pour les tester seules.</li>
<li>Mettre les contrôles <b>sur le chemin</b>, pas dans ta mémoire.</li>
<li>Rendre chaque service extérieur facultatif.</li>
<li>Préparer le retour avant le départ.</li>
<li>Faire vérifier sa liste complète par un programme.</li></ul>`,
  ateliers: [],
  questions: [
    { id: 'modele', q: 'Que fait la ligne <code>!.env.example</code> ?', choix: ['Elle garde le modèle malgré la règle d’avant', 'Elle supprime le modèle', 'Elle le chiffre'], bonne: 0, explication: 'Le point d’exclamation fait une exception.' },
    { id: 'pourquoi', q: 'Quel commentaire est le plus utile ?', choix: ['« Ajoute 1 à n »', '« On attend 24 heures, car une annonce peut être seulement réservée »', '« Code »'], bonne: 1, explication: 'Il donne la raison, que le code ne peut pas dire.' },
    { id: 'annuler', q: 'Les corrections de données de ce site peuvent être annulées.', vf: true, explication: 'Chacune est notée dans la base.' }
  ]
});
