COURS.registre.notion({
  id: 'droits-linux', titre: 'Les droits sous Linux', synonymes: ['chmod', 'permissions'],
  theme: 'exploitation', niveau: 'intermédiaire', duree: '9 min', avant: ['lire-commande'],
  resume: 'Tu sauras lire rwx et corriger un « Permission denied ».',
  html: String.raw`
<p>Sous Linux, chaque fichier dit qui peut faire quoi. <code>ls -l</code> l’affiche :</p>
<pre>-rw-r--r-- 1 eleve eleve  120 Dec 16 10:00 notes.txt</pre>
<p>Le premier caractère est <code>d</code> pour un dossier, <code>-</code> pour un fichier. Viennent ensuite trois groupes de trois lettres :</p>
<table><tr><th>rw-</th><th>r--</th><th>r--</th></tr><tr><td>le propriétaire</td><td>son groupe</td><td>tous les autres</td></tr></table>
<ul><li><code>r</code> (<i>read</i>) : lire ;</li><li><code>w</code> (<i>write</i>) : modifier ;</li><li><code>x</code> (<i>execute</i>) : lancer comme un programme ;</li><li><code>-</code> : pas ce droit.</li></ul>
<div class="analogie"><p>Dans une maison, tu as toutes les clés, ta famille a celle de l’entrée, et les passants peuvent, au mieux, regarder par la fenêtre.</p></div>
<h2>Changer les droits</h2>
<p><code>chmod +x script.sh</code> ajoute le droit de lancer le fichier.</p>
<p>On peut aussi donner trois chiffres, un par groupe. Chaque chiffre est une addition : <b>4</b> pour lire, <b>2</b> pour modifier, <b>1</b> pour lancer.</p>
<table><tr><th>Chiffres</th><th>Sens</th></tr><tr><td><code>600</code></td><td>moi seul : lire et modifier (4 + 2)</td></tr><tr><td><code>644</code></td><td>je modifie, les autres lisent</td></tr><tr><td><code>755</code></td><td>tout le monde peut lire et lancer, moi seul modifie</td></tr></table>`,
  ateliers: [
    { id: 'lancer', type: 'terminal', systeme: 'linux', titre: 'Permission denied', consigne: '<p>Lance le script avec <code>./bonjour.sh</code>. Il est refusé : donne-lui le droit d’être lancé, puis recommence.</p>', indice: '<code>chmod +x bonjour.sh</code>, puis de nouveau <code>./bonjour.sh</code>.',
      fichiers: { 'bonjour.sh': 'echo Le script fonctionne\n' }, solution: ['./bonjour.sh', 'chmod +x bonjour.sh', './bonjour.sh'], peutEchouer: true, attendu: [{ affiche: 'Le script fonctionne' }] },
    { id: 'cle', type: 'terminal', systeme: 'linux', titre: 'Protéger un fichier privé', consigne: '<p>Tout le monde peut lire <code>cle-privee.txt</code>. Change ses droits pour que <b>toi seul</b> puisses le lire et le modifier.</p>', indice: 'Lire et modifier : 4 + 2 = 6. Rien pour les autres : 0. Donc <code>chmod 600 cle-privee.txt</code>. Vérifie avec <code>ls -l</code>.',
      fichiers: { 'cle-privee.txt': 'exemple\n' }, solution: ['ls -l', 'chmod 600 cle-privee.txt', 'ls -l'], attendu: [{ mode: ['cle-privee.txt', '600'] }] }
  ],
  pieges: String.raw`<ul><li><b><code>chmod 777</code></b> donne tous les droits à tout le monde. On le voit souvent en « solution » sur Internet : c’est presque toujours une mauvaise idée.</li>
<li><b>Ajouter <code>sudo</code> sans réfléchir.</b> Le fichier créé appartient alors à l’administrateur, et tu ne peux plus le modifier normalement.</li></ul>`,
  questions: [
    { id: 'lire', q: 'Avec <code>-rw-r--r--</code>, que peuvent faire « tous les autres » ?', choix: ['Lire', 'Modifier', 'Rien'], bonne: 0, explication: 'Le dernier groupe est <code>r--</code> : lecture seulement.' },
    { id: 'chiffre', q: 'Que veut dire le chiffre 7 ?', choix: ['Lire seulement', 'Lire, modifier et lancer', 'Aucun droit'], bonne: 1, explication: '4 + 2 + 1 = 7.' },
    { id: '777', q: '<code>chmod 777</code> est une bonne solution à un problème de droits.', vf: false, explication: 'Tout le monde pourrait modifier le fichier. Donne seulement le droit nécessaire.' }
  ],
  retenir: ['<code>r</code> lire, <code>w</code> modifier, <code>x</code> lancer.', 'Trois groupes : moi, mon groupe, les autres.', 'Donne le minimum de droits nécessaire.']
});
