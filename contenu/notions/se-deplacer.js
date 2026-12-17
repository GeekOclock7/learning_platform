COURS.registre.notion({
  id: 'se-deplacer', titre: 'Se déplacer et lire des fichiers', synonymes: ['ls', 'cd', 'cat', 'pwd'],
  theme: 'terminal', niveau: 'débutant', duree: '12 min', avant: ['chemin'],
  resume: 'Tu sauras te repérer dans des dossiers, voir ce qu’ils contiennent et lire un fichier, sans rien modifier.',
  html: String.raw`
<p>Quelques commandes suffisent pour explorer. Elles <b>lisent seulement</b> : elles ne peuvent rien abîmer.</p>
<table><tr><th>Pour…</th><th>Linux</th><th>PowerShell</th></tr>
<tr><td>savoir où je suis</td><td><code>pwd</code></td><td><code>pwd</code></td></tr>
<tr><td>voir le contenu du dossier</td><td><code>ls</code></td><td><code>ls</code></td></tr>
<tr><td>entrer dans un dossier</td><td><code>cd Photos</code></td><td><code>cd Photos</code></td></tr>
<tr><td>remonter</td><td><code>cd ..</code></td><td><code>cd ..</code></td></tr>
<tr><td>lire un fichier</td><td><code>cat note.txt</code></td><td><code>cat note.txt</code></td></tr>
<tr><td>lire seulement la fin</td><td><code>tail -n 5 note.txt</code></td><td><code>cat note.txt -Tail 5</code></td></tr></table>
<p>Les noms viennent de l’anglais : <code>ls</code> pour <i>list</i> (lister), <code>cd</code> pour <i>change directory</i> (changer de dossier), <code>pwd</code> pour <i>print working directory</i> (afficher le dossier de travail).</p>
<div class="analogie"><p>Tu visites une maison dans le noir avec une lampe. <code>pwd</code> te dit dans quelle pièce tu es, <code>ls</code> éclaire ce qu’elle contient, <code>cd</code> te fait passer une porte, et <code>cat</code> lit un papier posé sur la table.</p></div>
<h2>Lire la fin d’un journal</h2>
<p>Beaucoup de programmes écrivent ce qu’ils font dans un fichier appelé <b>journal</b> (en anglais, <i>log</i>). Il peut contenir des milliers de lignes. Les plus récentes sont à la fin : c’est là qu’on regarde en premier quand quelque chose ne va pas. D’où l’utilité de <code>tail</code>, « la queue ».</p>
<h2>Chercher un mot</h2>
<p><code>grep Erreur journal.txt</code> n’affiche que les lignes contenant « Erreur ». Sous PowerShell : <code>Select-String Erreur journal.txt</code>.</p>
<h2>Deux touches à connaître</h2>
<ul><li><kbd>Tab</kbd> complète un nom : tape <code>cat jou</code>, puis <kbd>Tab</kbd>.</li><li><kbd>Flèche haut</kbd> rappelle la commande précédente.</li></ul>`,
  ateliers: [
    { id: 'linux', type: 'terminal', systeme: 'linux', titre: 'Trouver le message',
      consigne: '<p>Un message est caché dans un fichier du dossier <code>courrier</code>. Trouve-le et affiche-le.</p>',
      indice: 'Entre dans le dossier avec <code>cd courrier</code>, regarde ce qu’il contient avec <code>ls</code>, puis lis le fichier avec <code>cat</code>.',
      fichiers: { 'courrier/lettre.txt': 'Bravo, tu sais explorer un dossier !\n', 'courrier/vide.txt': '', 'musique/': null },
      solution: ['cd courrier', 'ls', 'cat lettre.txt'], attendu: [{ affiche: 'Bravo, tu sais explorer' }] },
    { id: 'journal', type: 'terminal', systeme: 'linux', titre: 'Enquêter dans un journal',
      consigne: '<p>Un programme s’est arrêté. Cherche les lignes qui contiennent le mot <code>Erreur</code> dans <code>journal.txt</code>.</p>',
      indice: '<code>grep</code>, puis le mot cherché, puis le nom du fichier.',
      fichiers: { 'journal.txt': '10:00 Démarrage\n10:01 Connexion réussie\n10:07 Erreur : disque plein\n10:08 Arrêt du programme\n' },
      solution: ['grep Erreur journal.txt'], attendu: [{ affiche: 'disque plein' }], bravo: 'La cause de la panne : le disque est plein.' },
    { id: 'windows', type: 'terminal', systeme: 'powershell', titre: 'Les dernières lignes, sous PowerShell',
      consigne: '<p>Affiche les 2 dernières lignes de <code>ventes.txt</code>.</p>',
      indice: 'Utilise <code>cat</code>, le nom du fichier, puis <code>-Tail</code> et le nombre de lignes.',
      fichiers: { 'ventes.txt': 'lundi : 4\nmardi : 7\nmercredi : 2\njeudi : 9\n' }, solution: ['cat ventes.txt -Tail 2'], attendu: [{ affiche: 'mercredi : 2\njeudi : 9' }] }
  ],
  pieges: String.raw`<ul><li><b><code>cd</code> sur un fichier ne marche pas.</b> On entre dans un dossier ; on lit un fichier avec <code>cat</code>.</li>
<li><b>« No such file or directory »</b> veut dire « aucun fichier ni dossier de ce nom ». Vérifie où tu es avec <code>pwd</code>, puis l’orthographe avec <code>ls</code>.</li>
<li><b>Aucune réponse n’est pas une panne.</b> <code>cd</code> n’affiche rien quand il réussit. Dans un terminal, le silence est souvent bon signe.</li></ul>`,
  questions: [
    { id: 'liste', q: 'Quelle commande montre le contenu du dossier courant ?', choix: ['<code>pwd</code>', '<code>ls</code>', '<code>cd</code>'], bonne: 1, explication: '<code>ls</code> liste le contenu. <code>pwd</code> dit seulement où tu es.' },
    { id: 'silence', q: 'Tu tapes <code>cd Photos</code> et rien ne s’affiche. Que s’est-il passé ?', choix: ['La commande a échoué', 'Tu es bien entré dans <code>Photos</code>', 'Le dossier est vide'], bonne: 1, explication: 'Sans message d’erreur, la commande a réussi. L’invite montre ton nouveau dossier.' },
    { id: 'fin', q: 'Un programme vient de planter. Quelle partie de son journal lis-tu d’abord ?', choix: ['Le début', 'La fin', 'Une ligne au hasard'], bonne: 1, explication: 'Les lignes récentes sont ajoutées à la fin : c’est là qu’apparaît ce qui précède la panne.' },
    { id: 'danger', q: '<code>ls</code> et <code>cat</code> peuvent abîmer tes fichiers.', vf: false, explication: 'Utilisées seules, elles lisent sans rien modifier.' }
  ],
  retenir: ['<code>pwd</code> : où suis-je ; <code>ls</code> : qu’y a-t-il ici ; <code>cd</code> : j’y vais ; <code>cat</code> : je lis.', 'Dans un journal, on regarde d’abord la fin.', 'Sans message d’erreur, une commande a réussi.']
});
