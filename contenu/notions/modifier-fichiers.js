COURS.registre.notion({
  id: 'modifier-fichiers', titre: 'Créer, copier, déplacer, supprimer', synonymes: ['mkdir', 'cp', 'mv', 'rm', 'touch'],
  theme: 'terminal', niveau: 'débutant', duree: '12 min', avant: ['se-deplacer'],
  resume: 'Tu sauras ranger des fichiers depuis un terminal, et supprimer sans te tromper.',
  html: String.raw`
<p>Ces commandes <b>changent vraiment</b> tes fichiers. Elles sont simples, mais demandent plus d’attention que les précédentes.</p>
<table><tr><th>Pour…</th><th>Linux</th><th>PowerShell</th></tr>
<tr><td>créer un dossier</td><td><code>mkdir Photos</code></td><td><code>mkdir Photos</code></td></tr>
<tr><td>créer un fichier vide</td><td><code>touch note.txt</code></td><td><code>New-Item note.txt</code></td></tr>
<tr><td>copier</td><td><code>cp note.txt copie.txt</code></td><td><code>cp note.txt copie.txt</code></td></tr>
<tr><td>déplacer</td><td><code>mv note.txt Archives</code></td><td><code>mv note.txt Archives</code></td></tr>
<tr><td>renommer</td><td><code>mv ancien.txt nouveau.txt</code></td><td><code>mv ancien.txt nouveau.txt</code></td></tr>
<tr><td>supprimer un fichier</td><td><code>rm note.txt</code></td><td><code>rm note.txt</code></td></tr>
<tr><td>supprimer un dossier plein</td><td><code>rm -r Archives</code></td><td><code>rm Archives -Recurse</code></td></tr></table>
<p>L’ordre est toujours le même : <b>d’abord le départ, ensuite l’arrivée</b>. Renommer, c’est déplacer vers un autre nom : c’est pourquoi <code>mv</code> fait les deux.</p>
<p>Les noms viennent encore de l’anglais : <i>make directory</i> (créer un dossier), <i>copy</i> (copier), <i>move</i> (déplacer), <i>remove</i> (retirer).</p>
<div class="analogie"><p>Copier, c’est photocopier une feuille : l’original reste. Déplacer, c’est changer la feuille de tiroir : il n’y en a toujours qu’une. Supprimer dans un terminal, c’est la passer au broyeur, pas la poser dans la corbeille.</p></div>
<h2>Plusieurs fichiers d’un coup</h2>
<p>L’étoile <code>*</code> remplace n’importe quelle suite de caractères. <code>*.jpg</code> veut dire « tous les noms qui finissent par <code>.jpg</code> ». Ainsi, <code>cp *.jpg Photos</code> copie toutes ces images dans <code>Photos</code>.</p>
<div class="attention"><p><code>rm</code> n’utilise pas la corbeille. Avant d’effacer avec une étoile, tape la même chose avec <code>ls</code> : <code>ls *.jpg</code> montre exactement ce que <code>rm *.jpg</code> supprimerait.</p></div>`,
  ateliers: [
    { id: 'ranger', type: 'terminal', systeme: 'linux', titre: 'Ranger des photos',
      consigne: '<p>Crée un dossier <code>Photos</code>, puis déplace dedans tous les fichiers <code>.jpg</code>. Le fichier <code>liste.txt</code> doit rester à sa place.</p>',
      indice: '<code>mkdir</code> crée le dossier. Ensuite, <code>mv *.jpg Photos</code> déplace d’un coup tous les noms qui finissent par <code>.jpg</code>.',
      fichiers: { 'mer.jpg': 'image', 'montagne.jpg': 'image', 'liste.txt': 'pain\n' }, solution: ['mkdir Photos', 'mv *.jpg Photos'],
      attendu: [{ existe: 'Photos/mer.jpg' }, { existe: 'Photos/montagne.jpg' }, { absent: 'mer.jpg' }, { absent: 'montagne.jpg' }, { existe: 'liste.txt' }] },
    { id: 'copie', type: 'terminal', systeme: 'powershell', titre: 'Copier avant de modifier, sous PowerShell',
      consigne: '<p>Avant de toucher à un réglage, on garde une copie. Copie <code>reglages.txt</code> sous le nom <code>reglages-copie.txt</code>.</p>',
      indice: '<code>cp</code>, puis le nom de départ, puis le nom de la copie.',
      fichiers: { 'reglages.txt': 'volume = 5\n' }, solution: ['cp reglages.txt reglages-copie.txt'], attendu: [{ contient: ['reglages-copie.txt', 'volume = 5'] }, { existe: 'reglages.txt' }], bravo: 'En cas d’erreur, tu pourras revenir en arrière.' }
  ],
  pieges: String.raw`<ul><li><b>Écraser sans le vouloir.</b> Sous Linux, si l’arrivée existe déjà, <code>cp</code> et <code>mv</code> la remplacent sans prévenir.</li>
<li><b>Un espace mal placé.</b> <code>rm * .jpg</code>, avec un espace, demande de supprimer <i>tout</i>, puis un fichier nommé <code>.jpg</code>.</li>
<li><b>Copier un dossier.</b> Sous Linux, il faut l’option <code>-r</code> : <code>cp -r Photos Copie</code>.</li></ul>`,
  questions: [
    { id: 'renommer', q: 'Comment renommer <code>a.txt</code> en <code>b.txt</code> ?', choix: ['<code>mv a.txt b.txt</code>', '<code>mv b.txt a.txt</code>', '<code>cp a.txt b.txt</code>'], bonne: 0, explication: 'Le départ d’abord, l’arrivée ensuite. <code>cp</code> laisserait aussi l’ancien fichier.' },
    { id: 'corbeille', q: 'Un fichier supprimé avec <code>rm</code> se retrouve dans la corbeille.', vf: false, explication: 'Il est effacé directement. Seule une sauvegarde permet de le retrouver à coup sûr.' },
    { id: 'verifier', q: 'Tu veux lancer <code>rm *.txt</code>. Quel est le bon réflexe ?', choix: ['Fermer les yeux et appuyer sur Entrée', 'Taper d’abord <code>ls *.txt</code> pour voir ce qui serait supprimé', 'Ajouter une deuxième étoile'], bonne: 1, explication: '<code>ls</code> ne modifie rien et montre exactement les noms concernés.' },
    { id: 'original', q: 'Après <code>cp photo.jpg Archives</code>, combien y a-t-il d’exemplaires ?', choix: ['Un', 'Deux', 'Aucun'], bonne: 1, explication: 'Copier garde l’original et crée un second exemplaire dans <code>Archives</code>.' }
  ],
  retenir: ['D’abord le départ, ensuite l’arrivée.', '<code>rm</code> efface sans corbeille : vérifie avant avec <code>ls</code>.', 'Garde une copie avant de modifier quelque chose d’important.']
});
