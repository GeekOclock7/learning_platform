COURS.registre.notion({
  id: 'disque-montage', titre: 'Disques et points de montage', synonymes: ['point de montage', 'mount', 'df', 'clé usb', 'disque plein'],
  theme: 'exploitation', niveau: 'intermédiaire', duree: '8 min', avant: ['chemin', 'materiel', 'tube-redirection'],
  resume: 'Tu sauras où apparaît une clé USB sous Linux, et vérifier la place qui reste.',
  html: String.raw`
<p>Sous Windows, chaque disque a une lettre : <code>C:</code>, <code>E:</code>. Sous Linux, il n’y a pas de lettres. Tout part d’un seul dossier, la racine <code>/</code>, et un disque apparaît <b>dans un dossier</b>.</p>
<h2>Monter un disque</h2>
<p>Relier un disque à un dossier s’appelle le <b>monter</b>. Ce dossier est son <b>point de montage</b>, par exemple <code>/mnt/cle</code>. On le <b>démonte</b> avant de le débrancher, pour que les dernières écritures soient terminées.</p>
<div class="analogie"><p>Le point de montage est une porte dans un couloir. Quand la clé est branchée, la porte donne sur une autre pièce. Sinon, elle donne sur un simple placard.</p></div>
<h2>Le piège du placard</h2>
<p>Si la clé est débranchée, le dossier <code>/mnt/cle</code> <b>existe toujours</b>. Mais il est vide, et se trouve sur le disque principal. Un script qui y copie des fichiers ne verra aucune erreur : il remplira le mauvais disque. Un bon script vérifie donc que la clé est bien montée.</p>
<h2>Voir la place qui reste</h2>
<pre>df -h</pre>
<p><code>df</code> liste les disques et leur remplissage ; <code>-h</code> affiche des tailles lisibles, en Mo ou en Go. Un disque plein provoque des pannes étranges : impossible d’écrire dans la base, ni même dans le journal.</p>
<h2>Que supprimer ?</h2>
<p>D’abord ce qui se <b>recrée tout seul</b> : vieux journaux, fichiers temporaires, copies d’installation. Jamais la base, ni un fichier dont tu ignores le rôle.</p>`,
  ateliers: [
    { id: 'place', type: 'terminal', systeme: 'linux', titre: 'Faire de la place', consigne: '<p>Le disque est presque plein. Vérifie-le, puis supprime <code>temporaire/install.zip</code>, une vieille copie d’installation. Garde le dossier <code>photos</code>.</p>', indice: '<code>df -h</code>, puis <code>rm temporaire/install.zip</code>, puis encore <code>df -h</code> pour vérifier.', fichiers: { 'photos/ete.jpg': 'image\n', 'temporaire/install.zip': 'archive\n' }, machine: { disque: { base: 40, fichiers: { 'temporaire/install.zip': 45, 'photos/ete.jpg': 10 } }, services: {  } }, solution: ['df -h', 'ls -l temporaire', 'rm temporaire/install.zip', 'df -h'], attendu: [{ absent: 'temporaire/install.zip' }, { existe: 'photos/ete.jpg' }, { disque: 60 }], bravo: 'Vérifier avant et après : tu sais que la place est vraiment revenue.' }
  ],
  pieges: String.raw`<ul><li><b>Garder la sauvegarde sur le même disque.</b> Si le disque meurt, les deux disparaissent.</li>
<li><b>Attendre qu’il soit plein.</b> Préviens quelqu’un dès 90 %. À 100 %, il est trop tard pour que le programme écrive son message.</li></ul>`,
  questions: [
    { id: 'lettre', q: 'Sous Linux, où apparaît une clé USB ?', choix: ['Sous la lettre E:', 'Dans un dossier', 'Sur le bureau, toujours'], bonne: 1, explication: 'Ce dossier est son point de montage.' },
    { id: 'debranche', q: 'La clé est débranchée et un script écrit dans <code>/mnt/cle</code>. Que se passe-t-il ?', choix: ['Une erreur s’affiche toujours', 'La clé reçoit les fichiers plus tard', 'Les fichiers vont sur le disque principal'], bonne: 2, explication: 'Le dossier existe toujours. Il faut vérifier le montage.' },
    { id: 'plein', q: 'Quelle commande montre la place restante ?', choix: ['<code>df -h</code>', '<code>ls</code>', '<code>pwd</code>'], bonne: 0, explication: 'Regarde la colonne du pourcentage utilisé.' }
  ],
  retenir: ['Sous Linux, un disque apparaît dans un dossier : son point de montage.', 'Vérifie que la clé est montée avant d’y écrire.', '<code>df -h</code> montre la place qui reste.']
});
