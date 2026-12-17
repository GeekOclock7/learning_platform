COURS.registre.notion({
  id: 'tube-redirection', titre: 'Tubes et redirections', synonymes: ['tube', 'pipe', 'redirection'],
  theme: 'terminal', niveau: 'débutant', duree: '10 min', avant: ['se-deplacer'],
  resume: 'Tu sauras enregistrer le résultat d’une commande et faire travailler deux commandes ensemble.',
  html: String.raw`
<p>Une commande affiche normalement son résultat à l’écran. Trois signes permettent de l’envoyer ailleurs.</p>
<table><tr><th>Signe</th><th>Effet</th></tr>
<tr><td><code>&gt;</code></td><td>écrit le résultat dans un fichier, <b>en remplaçant</b> son contenu</td></tr>
<tr><td><code>&gt;&gt;</code></td><td><b>ajoute</b> le résultat à la fin du fichier</td></tr>
<tr><td><code>|</code></td><td>donne le résultat à une autre commande. On l’appelle le <b>tube</b> (en anglais, <i>pipe</i>)</td></tr></table>
<h2>Écrire dans un fichier</h2>
<pre>echo pain > courses.txt
echo lait >> courses.txt
cat courses.txt</pre>
<p>La première ligne crée le fichier, la deuxième ajoute « lait » en dessous. <code>cat</code> affiche donc deux lignes. Si la deuxième ligne utilisait <code>&gt;</code>, « pain » aurait disparu.</p>
<h2>Enchaîner deux commandes</h2>
<div class="analogie"><p>Dans un atelier, une personne épluche les légumes et les passe à la suivante, qui les coupe. Chacune fait une seule chose, mais ensemble elles préparent la soupe. Le tube est la main qui transmet.</p></div>
<pre>cat journal.txt | grep Erreur</pre>
<p><code>cat</code> lit tout le fichier, puis passe le texte à <code>grep</code>, qui garde seulement les lignes contenant « Erreur ».</p>
<p>On peut aussi combiner : <code>cat journal.txt | grep Erreur &gt; erreurs.txt</code> enregistre ces lignes dans un nouveau fichier.</p>
<p>Sur un clavier français d’ordinateur PC, le tube <code>|</code> s’obtient avec <kbd>Alt Gr</kbd> + <kbd>6</kbd>.</p>`,
  ateliers: [
    { id: 'liste', type: 'terminal', systeme: 'linux', titre: 'Ajouter sans effacer',
      consigne: '<p>Ajoute <code>oeufs</code> à la fin de <code>courses.txt</code>, sans perdre ce qui s’y trouve déjà.</p>',
      indice: '<code>echo oeufs</code> affiche le mot. Pour l’ajouter à un fichier, il faut deux fois le signe : <code>&gt;&gt;</code>.',
      fichiers: { 'courses.txt': 'pain\nlait\n' }, solution: ['echo oeufs >> courses.txt'], attendu: [{ contient: ['courses.txt', 'pain\nlait\noeufs'] }] },
    { id: 'filtrer', type: 'terminal', systeme: 'linux', titre: 'Extraire les erreurs',
      consigne: '<p>Crée un fichier <code>erreurs.txt</code> contenant seulement les lignes de <code>journal.txt</code> où figure le mot <code>Erreur</code>.</p>',
      indice: 'Filtre avec <code>grep Erreur journal.txt</code>, puis envoie le résultat dans <code>erreurs.txt</code> avec <code>&gt;</code>.',
      fichiers: { 'journal.txt': '08:00 Démarrage\n08:05 Erreur : réseau absent\n08:06 Nouvel essai\n08:09 Erreur : délai dépassé\n' },
      solution: ['cat journal.txt | grep Erreur > erreurs.txt'], attendu: [{ contient: ['erreurs.txt', '08:05 Erreur : réseau absent\n08:09 Erreur : délai dépassé'] }] }
  ],
  pieges: String.raw`<ul><li><b><code>&gt;</code> efface l’ancien contenu</b>, sans demander. En cas de doute, utilise <code>&gt;&gt;</code>.</li>
<li><b>Ne lis et n’écris pas le même fichier.</b> Sous Linux, <code>grep a liste.txt &gt; liste.txt</code> vide le fichier avant même de le lire.</li></ul>`,
  questions: [
    { id: 'remplacer', q: '<code>notes.txt</code> contient déjà du texte. Que fait <code>echo salut &gt; notes.txt</code> ?', choix: ['Ajoute « salut » à la fin', 'Remplace tout le contenu par « salut »', 'Affiche « salut » à l’écran'], bonne: 1, explication: 'Un seul signe <code>&gt;</code> remplace. Pour ajouter, il en faut deux.' },
    { id: 'tube', q: 'Que fait le tube <code>|</code> ?', choix: ['Il enregistre dans un fichier', 'Il donne le résultat d’une commande à la suivante', 'Il annule la commande'], bonne: 1, explication: 'Il transmet le texte de gauche à la commande de droite.' },
    { id: 'lire', q: 'Que fait <code>cat ventes.txt | grep lundi</code> ?', choix: ['Affiche les lignes de <code>ventes.txt</code> contenant « lundi »', 'Crée un fichier nommé <code>lundi</code>', 'Supprime la ligne « lundi »'], bonne: 0, explication: '<code>cat</code> lit le fichier et <code>grep</code> garde les lignes qui contiennent le mot.' }
  ],
  retenir: ['<code>&gt;</code> remplace, <code>&gt;&gt;</code> ajoute.', '<code>|</code> passe le résultat à la commande suivante.', 'On combine de petites commandes simples pour faire un travail précis.']
});
