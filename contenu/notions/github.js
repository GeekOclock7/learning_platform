COURS.registre.notion({
  id: 'github', titre: 'GitHub et le travail partagé', synonymes: ['github', 'pull request', 'push', 'pull', 'clone'],
  theme: 'git', niveau: 'débutant', duree: '10 min', avant: ['branche'],
  resume: 'Tu sauras envoyer ton projet en ligne, récupérer celui des autres et proposer un changement.',
  html: String.raw`
<p><b>Git</b> est le programme qui garde l’historique, sur ton ordinateur. <b>GitHub</b> est un site qui héberge une copie du dépôt, pour la partager. GitLab et Codeberg en sont d’autres.</p>
<div class="analogie"><p>Git est ton cahier. GitHub est la bibliothèque où tu déposes une copie, que d’autres peuvent lire et compléter.</p></div>
<h2>Échanger</h2>
<table><tr><th>Commande</th><th>Effet</th></tr><tr><td><code>git clone adresse</code></td><td>copie un dépôt en ligne sur ton ordinateur</td></tr><tr><td><code>git push</code></td><td>envoie tes commits en ligne</td></tr><tr><td><code>git pull</code></td><td>récupère les commits des autres</td></tr></table>
<p>La première fois que tu envoies une nouvelle branche, il faut la nommer : <code>git push -u origin ma-branche</code>. <code>origin</code> désigne le dépôt en ligne. Ensuite, <code>git push</code> suffit.</p>
<p>Si quelqu’un a envoyé du travail avant toi, <code>push</code> est refusé. C’est une protection : fais d’abord <code>git pull</code>, puis recommence.</p>
<h2>Mettre en ligne un dossier existant</h2>
<p>Crée d’abord un dépôt <b>vide</b> sur le site de GitHub. Puis relie ton dossier à ce dépôt, une seule fois :</p>
<pre>git remote add origin ADRESSE-DU-DEPOT
git push -u origin main</pre>
<p><code>remote add</code> enregistre l’adresse sous le nom <code>origin</code>. Avant d’envoyer, vérifie que <code>.gitignore</code> écarte bien les secrets.</p>
<h2>Proposer un changement</h2>
<p>Sur un projet partagé, on ne modifie pas directement <code>main</code>. On envoie une branche, puis on ouvre une <b>pull request</b>, « demande d’intégration ». Les autres voient les lignes changées, discutent, puis acceptent ou non.</p>
<h2>Public ou privé</h2>
<p>Un dépôt <b>public</b> est visible par tout le monde, historique compris. Un dépôt <b>privé</b> est réservé aux personnes invitées. « Public » ne veut pas dire « libre de droits » : c’est la <b>licence</b> qui dit ce que les autres peuvent faire du code.</p>
<h2>Le README</h2>
<p>Le fichier <code>README.md</code> est la première page que voit un visiteur. Il dit à quoi sert le projet, comment le lancer et où trouver le reste. Écris-le pour quelqu’un qui ne connaît rien : dans six mois, ce sera peut-être toi.</p>`,
  ateliers: [{ id: 'pousser', type: 'terminal', systeme: 'linux', schema: true, titre: 'Un envoi refusé', consigne: '<p>Tu as un commit à envoyer. Essaie <code>git push</code> : il est refusé, car Léa a envoyé du travail entre-temps. Récupère-le, puis envoie le tien.</p>',
    indice: 'D’abord <code>git pull</code>, qui réunit les deux travaux, puis de nouveau <code>git push</code>.',
    git: { distant: true, commits: [{ message: 'Crée le projet', fichiers: { 'liste.txt': 'pain\n' } }], avance: { message: 'Léa ajoute ses idées', fichiers: { 'idees-lea.txt': 'gâteau\n' } } }, fichiers: { 'notes.txt': 'à relire\n' },
    solution: ['git add notes.txt', 'git commit -m "Ajoute mes notes"', 'git push', 'git pull', 'git push'], peutEchouer: true, attendu: [{ envoye: true }, { suivi: 'notes.txt' }, { suivi: 'idees-lea.txt' }], bravo: 'Le dépôt en ligne contient maintenant ton travail et celui de Léa.' }],
  pieges: String.raw`<ul><li><b>Rendre public un ancien projet sans vérifier.</b> Un secret retiré hier est toujours dans l’historique.</li>
<li><b>Forcer l’envoi.</b> <code>git push --force</code> peut effacer le travail des autres.</li></ul>`,
  questions: [
    { id: 'difference', q: 'Quelle est la différence entre Git et GitHub ?', choix: ['Aucune', 'Git garde l’historique, GitHub est un site qui en héberge une copie', 'GitHub est une version plus récente de Git'], bonne: 1, explication: 'On peut utiliser Git sans jamais aller sur GitHub.' },
    { id: 'refus', q: '<code>git push</code> est refusé, car le dépôt en ligne a avancé. Que faire ?', choix: ['<code>git pull</code>, puis <code>git push</code>', 'Forcer l’envoi', 'Supprimer le dépôt'], bonne: 0, explication: 'Tu récupères d’abord le travail des autres, pour ne pas l’écraser.' },
    { id: 'pr', q: 'À quoi sert une pull request ?', choix: ['À télécharger un projet', 'À proposer un changement pour qu’il soit relu', 'À signaler un virus'], bonne: 1, explication: 'Le changement n’entre dans la version principale qu’une fois accepté.' }
  ],
  retenir: ['Git est sur ta machine, GitHub est en ligne.', '<code>push</code> envoie, <code>pull</code> récupère.', 'Une pull request fait relire un changement avant de l’accepter.']
});
