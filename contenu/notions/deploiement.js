COURS.registre.notion({
  id: 'deploiement', titre: 'Mettre en ligne', synonymes: ['déploiement', 'production', 'mise en production'],
  theme: 'git', niveau: 'intermédiaire', duree: '10 min', avant: ['github', 'service'],
  resume: 'Tu sauras comment une modification passe de ton ordinateur au vrai site, sans mauvaise surprise.',
  html: String.raw`
<p>Le code modifié sur ton ordinateur ne change pas le site que voient les visiteurs. Il faut l’amener sur la machine du site : c’est le <b>déploiement</b>. Le vrai site, utilisé par de vraies personnes, s’appelle la <b>production</b>.</p>
<div class="analogie"><p>Un restaurant essaie une nouvelle recette en cuisine avant de la mettre à la carte. Et il garde l’ancienne recette, au cas où.</p></div>
<h2>Les étapes</h2>
<ol><li><b>Sauvegarder</b> les données.</li><li><b>Récupérer</b> la nouvelle version, souvent avec <code>git pull</code>.</li><li><b>Installer</b> les bibliothèques si leur liste a changé.</li><li><b>Redémarrer</b> le programme, pour qu’il lise le nouveau code.</li><li><b>Vérifier</b> que le site répond et que la nouveauté marche.</li></ol>
<p>La dernière étape est la plus oubliée. « Aucune erreur affichée » ne veut pas dire « ça marche » : ouvre le site et essaie.</p>
<h2>Prévoir le retour</h2>
<p>Avant de commencer, il faut savoir comment revenir à la version précédente. C’est le <b>retour en arrière</b>, en anglais <i>rollback</i>. Avec Git, l’ancienne version est toujours là.</p>
<p>On rassemble souvent toutes ces étapes dans un script : elles sont alors faites dans le même ordre, sans oubli.</p>
<h2>Préparer à côté</h2>
<p>Certains sites doivent être <b>fabriqués</b> avant d’être servis. Si on le fait à la place de l’ancien, une erreur coupe le site. On prépare donc la nouvelle version dans un autre dossier :</p>
<ol><li>lancer les tests : au moindre échec, on s’arrête ;</li><li>fabriquer à côté, pendant que l’ancienne version continue ;</li><li>sauvegarder la base ;</li><li>échanger les deux dossiers et redémarrer ;</li><li>ouvrir le site comme un visiteur. S’il ne répond pas, remettre l’ancien tout seul.</li></ol>
<p>Ainsi, dans la plupart des cas, un échec ne change rien pour les visiteurs.</p>`,
  ateliers: [{ id: 'correctif', type: 'terminal', systeme: 'linux', titre: 'Déployer un correctif', consigne: '<p>Le site est en panne à cause d’un mauvais réglage. La correction est prête dans le dépôt en ligne. Récupère-la, redémarre le service <code>site</code>, puis vérifie avec <code>curl http://localhost:3000</code>.</p>',
    indice: '<code>git pull</code>, puis <code>sudo systemctl restart site</code>, puis <code>curl http://localhost:3000</code>.',
    git: { distant: true, commits: [{ message: 'Change le port', fichiers: { 'reglages.txt': 'port = trois mille\n' } }], avance: { message: 'Corrige le port', fichiers: { 'reglages.txt': 'port = 3000\n' } } },
    machine: { services: { site: { etat: 'failed', port: 3000, reponse: 'Bienvenue sur le site', journal: ['Erreur : le port doit être un nombre'], si: { fichier: 'reglages.txt', contient: 'port = 3000' }, panne: 'Erreur : le port doit être un nombre' } } },
    solution: ['git pull', 'sudo systemctl restart site', 'curl http://localhost:3000'], attendu: [{ contient: ['reglages.txt', 'port = 3000'] }, { service: ['site', 'active'] }, { affiche: 'Bienvenue sur le site' }] }],
  pieges: String.raw`<ul><li><b>Modifier directement sur la machine du site.</b> La correction n’existe nulle part ailleurs, et la prochaine mise à jour l’efface.</li>
<li><b>Voir encore l’ancienne version.</b> Ton navigateur garde des copies, le <a href="#/glossaire/cache">cache</a>. Recharge avec <kbd>Ctrl</kbd> + <kbd>F5</kbd>.</li></ul>`,
  questions: [
    { id: 'redemarrer', q: 'Tu as récupéré le nouveau code du serveur, mais rien ne change. Pourquoi ?', choix: ['Le programme en marche utilise encore l’ancien code', 'Git n’a pas marché', 'Il faut attendre une nuit'], bonne: 0, explication: 'Le code est lu au démarrage : il faut redémarrer le programme.' },
    { id: 'verifier', q: 'Quelle est la dernière étape d’un déploiement ?', choix: ['Éteindre la machine', 'Vérifier que le site marche vraiment', 'Supprimer l’ancienne version'], bonne: 1, explication: 'L’absence d’erreur ne prouve rien.' },
    { id: 'retour', q: 'Quand faut-il penser au retour en arrière ?', choix: ['Après la panne', 'Avant de déployer', 'Jamais'], bonne: 1, explication: 'En pleine panne, on réfléchit moins bien.' }
  ],
  retenir: ['Déployer : sauvegarder, récupérer, redémarrer, vérifier.', 'La production est le vrai site.', 'Prépare toujours le retour en arrière.']
});
