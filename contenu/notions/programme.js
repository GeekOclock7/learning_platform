COURS.registre.notion({
  id: 'programme', titre: 'Qu’est-ce qu’un programme ?', synonymes: ['programme', 'logiciel', 'application', 'processus'],
  theme: 'debuter', niveau: 'débutant', duree: '7 min', avant: ['fichier-dossier'],
  resume: 'Tu sauras ce qu’est un programme, ce qui se passe quand tu le lances, et à quoi sert Windows ou Linux.',
  html: String.raw`
<p>Un <b>programme</b> est une suite d’instructions que l’ordinateur suit dans l’ordre. Ton navigateur, la calculatrice et un jeu sont des programmes. On dit aussi <i>logiciel</i> ou <i>application</i>.</p>
<div class="analogie"><p>Un programme est une recette. Écrite dans un livre, elle ne fait rien. Quand quelqu’un la suit en cuisine, le plat se prépare.</p></div>
<h2>Enregistré ou en marche</h2>
<p>Cette différence est importante :</p>
<ul><li>un programme <b>enregistré</b> est un fichier (ou plusieurs) posé sur le <a href="#/glossaire/disque">disque</a>. C’est la recette dans le livre ;</li>
<li>un programme <b>en marche</b> s’appelle un <b>processus</b>. C’est la recette en train d’être cuisinée.</li></ul>
<p>Quand tu cliques sur une icône, l’ordinateur lit le fichier, le copie dans sa <a href="#/glossaire/memoire">mémoire</a> et commence à suivre les instructions.</p>
<p>La mémoire est rapide, mais elle est <b>vidée quand le programme s’arrête</b>. C’est pour cela qu’un texte non enregistré est perdu après une coupure de courant : il n’était pas encore écrit dans un fichier.</p>
<h2>Le système d’exploitation</h2>
<p>Un programme un peu spécial démarre avant tous les autres : le <b>système d’exploitation</b>. Il gère l’écran, le clavier, les fichiers, et partage l’ordinateur entre les programmes. <b>Windows</b>, <b>macOS</b> et <b>Linux</b> en sont trois.</p>
<p>Tu connais peut-être moins <b>Linux</b>. Il est gratuit et très utilisé sur les ordinateurs qui font tourner les sites web. C’est pour cela qu’on le retrouve dans beaucoup de projets.</p>
<h2>Le code</h2>
<p>Les instructions d’un programme sont écrites par des humains dans un <b>langage de programmation</b>. Le texte obtenu s’appelle le <b>code</b>. JavaScript et Python sont deux langages connus.</p>`,
  pieges: String.raw`<ul><li><b>Fermer la fenêtre n’arrête pas toujours le programme.</b> Certains continuent en arrière-plan, sans fenêtre.</li>
<li><b>Un programme fait ce qui est écrit, pas ce qu’on voulait dire.</b> Une erreur dans les instructions s’appelle un <i>bug</i>.</li></ul>`,
  questions: [
    { id: 'processus', q: 'Qu’est-ce qu’un processus ?', choix: ['Un programme en train de fonctionner', 'Un fichier sur le disque', 'Une pièce de l’ordinateur'], bonne: 0, explication: 'Le programme enregistré est la recette dans le livre. Le processus est la recette en train d’être cuisinée.' },
    { id: 'memoire', q: 'Tu écris un texte sans l’enregistrer et le courant se coupe. Pourquoi est-il perdu ?', choix: ['Le disque a été effacé', 'Il était seulement dans la mémoire, qui se vide', 'Windows supprime les textes trop courts'], bonne: 1, explication: 'La mémoire se vide à l’arrêt. Enregistrer, c’est copier le texte dans un fichier sur le disque, où il reste.' },
    { id: 'systeme', q: 'Lequel est un système d’exploitation ?', choix: ['Un navigateur', 'Linux', 'Une calculatrice'], bonne: 1, explication: 'Linux, comme Windows et macOS, démarre avant les autres programmes et leur partage l’ordinateur.' },
    { id: 'bug', q: 'Un programme devine ce que son auteur voulait dire.', vf: false, explication: 'Il suit exactement ses instructions, même si elles contiennent une erreur.' }
  ],
  ateliers: [],
  retenir: ['Un programme est une suite d’instructions ; en marche, il devient un processus.', 'La mémoire se vide à l’arrêt, les fichiers restent.', 'Windows et Linux sont des systèmes d’exploitation : ils font fonctionner tous les autres programmes.']
});
