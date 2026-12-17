COURS.registre.notion({
  id: 'branche', titre: 'Les branches', synonymes: ['merge', 'fusion', 'conflit'],
  theme: 'git', niveau: 'intermédiaire', duree: '12 min', avant: ['historique-git'],
  resume: 'Tu sauras essayer une idée à part, puis l’ajouter au projet si elle marche.',
  html: String.raw`
<p>Tu veux changer la page d’accueil, mais le site doit continuer à marcher pendant ce temps. Une <b>branche</b> est une ligne de travail séparée. La branche principale s’appelle souvent <code>main</code>.</p>
<div class="analogie"><p>Un auteur photocopie son chapitre pour essayer une autre fin. S’il l’aime, il la reporte dans le livre. Sinon, il jette la photocopie. Le livre n’a jamais été en danger.</p></div>
<pre>git switch -c nouvelle-page   # créer une branche et y aller
git switch main               # revenir à la branche principale
git merge nouvelle-page       # y ajouter le travail de la branche</pre>
<p>Quand tu changes de branche, les fichiers du dossier changent aussi : tu vois la version de cette branche.</p>
<h2>Le conflit</h2>
<p>Si les deux branches ont modifié <b>le même endroit</b> d’un fichier, Git ne peut pas deviner laquelle garder. Il s’arrête et écrit les deux versions :</p>
<pre>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD
Ouvert à 9 h
=======
Ouvert à 10 h
&gt;&gt;&gt;&gt;&gt;&gt;&gt; nouvel-horaire</pre>
<p>En haut, la version de ta branche actuelle ; en bas, celle qui arrive. Ce n’est pas une panne, c’est une question. Pour y répondre :</p>
<ol><li>écris dans le fichier la version voulue, sans les lignes de repère ;</li><li><code>git add</code> ce fichier ;</li><li><code>git commit -m "…"</code> pour terminer.</li></ol>
<p>Tu préfères y réfléchir ? <code>git merge --abort</code> annule la fusion en cours.</p>`,
  ateliers: [
    { id: 'fusion', type: 'terminal', systeme: 'linux', schema: true, titre: 'Essayer puis fusionner', consigne: '<p>Crée une branche <code>contact</code>. Sur cette branche, crée un fichier <code>contact.txt</code> et enregistre-le dans un commit. Reviens ensuite sur <code>main</code> et fusionne. Regarde le dessin évoluer.</p>',
      indice: '<code>git switch -c contact</code>, <code>echo "Écris-nous" &gt; contact.txt</code>, <code>git add .</code>, <code>git commit -m "Ajoute la page contact"</code>, <code>git switch main</code>, <code>git merge contact</code>.',
      git: { commits: [{ message: 'Crée le site', fichiers: { 'accueil.txt': 'Bienvenue\n' } }] }, solution: ['git switch -c contact', 'echo "Écris-nous" > contact.txt', 'git add .', 'git commit -m "Ajoute la page contact"', 'git switch main', 'git merge contact'],
      attendu: [{ branche: 'main' }, { fusionnee: 'contact' }, { suivi: 'contact.txt' }] },
    { id: 'conflit', type: 'terminal', systeme: 'linux', schema: true, titre: 'Résoudre un conflit', consigne: '<p>Tu es sur <code>main</code>. Fusionne la branche <code>ete</code>. Les deux ont changé l’horaire : garde <code>Ouvert à 10 h</code>, puis termine la fusion.</p>',
      indice: 'Après <code>git merge ete</code>, lis le fichier avec <code>cat horaire.txt</code>. Réécris-le : <code>echo "Ouvert à 10 h" &gt; horaire.txt</code>, puis <code>git add horaire.txt</code> et <code>git commit -m "Garde l’horaire d’été"</code>.',
      git: { commits: [{ message: 'Crée l’horaire', fichiers: { 'horaire.txt': 'Ouvert à 8 h\n' } }, { message: 'Horaire d’été', branche: 'ete', fichiers: { 'horaire.txt': 'Ouvert à 10 h\n' } }, { message: 'Avance d’une heure', fichiers: { 'horaire.txt': 'Ouvert à 9 h\n' } }] },
      solution: ['git merge ete', 'cat horaire.txt', 'echo "Ouvert à 10 h" > horaire.txt', 'git add horaire.txt', 'git commit -m "Garde l’horaire d’été"'], attendu: [{ fusionnee: 'ete' }, { propre: true }, { contient: ['horaire.txt', 'Ouvert à 10 h'] }], bravo: 'Tu as répondu à la question de Git. Le dessin montre les deux lignes qui se rejoignent.' }
  ],
  pieges: String.raw`<ul><li><b>Travailler sans regarder sa branche.</b> <code>git status</code> l’affiche sur sa première ligne.</li>
<li><b>Garder une branche trop longtemps.</b> Plus elle s’éloigne de <code>main</code>, plus les conflits sont nombreux.</li></ul>`,
  questions: [
    { id: 'interet', q: 'Pourquoi créer une branche ?', choix: ['Pour travailler sans toucher à la version principale', 'Pour libérer de la place', 'Pour supprimer l’historique'], bonne: 0, explication: 'Si l’essai échoue, la version principale est intacte.' },
    { id: 'sens-conflit', q: 'Un conflit signifie que…', choix: ['le projet est cassé', 'deux changements touchent le même endroit', 'Git est mal installé'], bonne: 1, explication: 'Git te demande de choisir, car il ne peut pas deviner.' },
    { id: 'sens', q: 'Pour ajouter <code>idee</code> à <code>main</code>, tu dois être sur…', choix: ['<code>idee</code>', '<code>main</code>', 'n’importe quelle branche'], bonne: 1, explication: '<code>git merge idee</code> fait venir <code>idee</code> dans la branche où tu te trouves.' }
  ],
  retenir: ['Une branche isole un travail en cours.', 'On fusionne depuis la branche qui reçoit.', 'Un conflit est une question : choisis, <code>add</code>, <code>commit</code>.']
});
