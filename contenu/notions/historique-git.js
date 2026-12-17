COURS.registre.notion({
  id: 'historique-git', titre: 'Revenir en arrière avec Git', synonymes: ['git log', 'git diff', 'git revert', 'git restore'],
  theme: 'git', niveau: 'débutant', duree: '10 min', avant: ['git'],
  resume: 'Tu sauras relire l’histoire d’un projet et annuler une erreur sans tout perdre.',
  html: String.raw`
<h2>Relire</h2>
<pre>git log --oneline
a3f9c21 Corrige le prix
7be0d14 Ajoute la page contact</pre>
<p>Chaque commit a un <b>identifiant</b>, une suite de chiffres et de lettres. Les plus récents sont en haut.</p>
<p><code>git diff</code> montre ce qui a changé depuis le dernier enregistrement : une ligne avec <code>-</code> a été retirée, une ligne avec <code>+</code> a été ajoutée. Après un <code>git add</code>, elle n’affiche plus rien pour ce fichier : utilise <code>git diff --staged</code> pour voir ce qui est préparé.</p>
<h2>Annuler : trois situations</h2>
<table><tr><th>Situation</th><th>Commande</th></tr><tr><td>J’ai abîmé un fichier, pas encore enregistré</td><td><code>git restore fichier</code></td></tr><tr><td>J’ai préparé un fichier par erreur</td><td><code>git restore --staged fichier</code></td></tr><tr><td>Le commit est fait, et il était mauvais</td><td><code>git revert --no-edit identifiant</code></td></tr></table>
<p><code>git revert</code> n’efface rien : il crée un <b>nouveau</b> commit, qui fait l’inverse. L’histoire reste complète et honnête. <code>--no-edit</code> garde le message proposé.</p>
<div class="note"><p>Sans <code>--no-edit</code>, ou si tu oublies <code>-m</code> dans un commit, un vrai Git ouvre un éditeur de texte. Si tu te retrouves dans <b>Vim</b>, un éditeur sans bouton, tape <code>:wq</code> puis Entrée pour enregistrer et sortir.</p></div>
<div class="analogie"><p>Dans un livre de comptes, on n’arrache pas une page. On ajoute une ligne qui corrige l’erreur.</p></div>
<h2>Lire une différence</h2>
<pre>- const LIMITE = 5;
+ const LIMITE = 10;</pre>
<p>Une ligne qui commence par <code>-</code> a été retirée, une ligne qui commence par <code>+</code> a été ajoutée. Git n’écrit pas « modifié » : il montre l’ancienne ligne, puis la nouvelle. Relire ces lignes avant d’accepter un changement évite beaucoup d’erreurs.</p>`,
  ateliers: [
    { id: 'restaurer', type: 'terminal', systeme: 'linux', titre: 'Réparer un fichier abîmé', consigne: '<p><code>menu.txt</code> a été écrasé par erreur, mais pas encore enregistré. Regarde la différence avec <code>git diff</code>, puis remets le fichier comme avant.</p>',
      indice: 'La commande est <code>git restore menu.txt</code>.', git: { commits: [{ message: 'Ajoute le menu', fichiers: { 'menu.txt': 'Soupe\nTarte\n' } }] }, fichiers: { 'menu.txt': 'oups\n' },
      solution: ['git diff', 'git restore menu.txt', 'cat menu.txt'], attendu: [{ contient: ['menu.txt', 'Soupe\nTarte'] }, { propre: true }] },
    { id: 'annuler', type: 'terminal', systeme: 'linux', schema: true, titre: 'Annuler un commit', consigne: '<p>Le dernier commit a mis un prix faux. Annule-le <b>sans effacer l’historique</b>. Le prix doit redevenir 12.</p>',
      indice: '<code>git revert --no-edit HEAD</code> : <code>HEAD</code> désigne le dernier commit de l’endroit où tu es.', git: { commits: [{ message: 'Crée la liste des prix', fichiers: { 'prix.txt': 'tarte = 12\n' } }, { message: 'Change le prix', fichiers: { 'prix.txt': 'tarte = 1200\n' } }] },
      solution: ['git log --oneline', 'git revert --no-edit HEAD', 'cat prix.txt'], attendu: [{ contient: ['prix.txt', 'tarte = 12\n'] }, { commits: 3 }], bravo: 'L’erreur, puis sa correction : tout est visible dans l’historique.' }
  ],
  pieges: String.raw`<ul><li><b><code>git restore</code> perd ce qui n’est pas enregistré.</b> Regarde <code>git diff</code> avant.</li>
<li><b><code>git reset --hard</code></b>, que tu croiseras sur Internet, efface les changements en cours et déplace l’historique. Ne l’utilise que si tu sais exactement pourquoi.</li></ul>`,
  questions: [
    { id: 'revert', q: 'Que fait <code>git revert</code> ?', choix: ['Il supprime un commit de l’histoire', 'Il crée un commit qui annule un ancien', 'Il supprime le dépôt'], bonne: 1, explication: 'L’erreur et sa correction restent toutes deux visibles.' },
    { id: 'diff', q: 'Dans <code>git diff</code>, une ligne qui commence par <code>+</code>…', choix: ['a été ajoutée', 'a été supprimée', 'contient une erreur'], bonne: 0, explication: '<code>-</code> marque les lignes retirées.' },
    { id: 'restore', q: 'Tu n’as pas fait de commit depuis deux jours et tu lances <code>git restore .</code> Que se passe-t-il ?', choix: ['Rien', 'Deux jours de modifications disparaissent', 'Git crée un commit'], bonne: 1, explication: 'Les fichiers suivis reviennent à leur dernier état enregistré. D’où l’intérêt de commits fréquents.' }
  ],
  retenir: ['<code>git log</code> raconte, <code>git diff</code> compare.', '<code>restore</code> avant le commit, <code>revert</code> après.', 'Des commits petits et fréquents rendent le retour facile.']
});
