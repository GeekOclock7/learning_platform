COURS.registre.notion({
  id: 'ssh', titre: 'SSH : travailler à distance', synonymes: ['ssh', 'connexion à distance', 'scp'],
  theme: 'exploitation', niveau: 'débutant', duree: '8 min', avant: ['terminal', 'nom-de-domaine', 'service'],
  resume: 'Tu sauras ouvrir un terminal sur une autre machine, et ne pas te tromper d’ordinateur.',
  html: String.raw`
<p>La machine d’un site est souvent ailleurs, sans écran ni clavier. <b>SSH</b> ouvre un terminal <i>sur cette machine</i>, depuis la tienne. Tout ce qui passe entre les deux est chiffré.</p>
<pre>ssh eleve@serveur</pre>
<p>Cela se lit : « connecte-moi à la machine <code>serveur</code>, avec l’utilisateur <code>eleve</code> ».</p>
<div class="analogie"><p>C’est une télécommande très complète. Tu es assis chez toi, mais chaque bouton agit là-bas.</p></div>
<h2>Où suis-je ?</h2>
<p>L’invite te le dit. Elle passe de <code>eleve@cours:~$</code> à <code>eleve@serveur:~$</code>. Regarde-la avant chaque commande importante : supprimer un fichier sur la mauvaise machine est une erreur classique. <code>exit</code> te ramène chez toi.</p>
<h2>Mot de passe ou clé</h2>
<p>SSH accepte un mot de passe, mais mieux vaut une <b>paire de clés</b>. La <b>clé publique</b> est posée sur le serveur, comme une serrure. La <b>clé privée</b> reste sur ton ordinateur et l’ouvre. On ne partage jamais la clé privée.</p>
<p><code>scp fichier.txt eleve@serveur:</code> copie un fichier vers l’autre machine, par le même chemin sécurisé.</p>
<h2>Créer sa paire de clés</h2>
<pre>ssh-keygen -t ed25519</pre>
<p>Cette commande crée deux fichiers dans le dossier <code>.ssh</code> de ton ordinateur. Celui qui finit par <code>.pub</code> est la clé publique. On ajoute son contenu sur le serveur, dans <code>~/.ssh/authorized_keys</code>. L’autre ne quitte jamais ta machine.</p>
<h2>Copier seulement ce qui a changé</h2>
<p><code>scp</code> copie tout à chaque fois. <code>rsync</code> compare les deux dossiers et n’envoie que les différences. Avec l’option <code>--delete</code>, il supprime aussi à l’arrivée ce qui n’existe plus au départ : vérifie bien le sens avant de le lancer.</p>`,
  ateliers: [{ id: 'distance', type: 'terminal', systeme: 'linux', titre: 'Dépanner à distance', consigne: '<p>Connecte-toi à <code>serveur</code> avec l’utilisateur <code>eleve</code>. Là-bas, redémarre le service <code>site</code>, qui a planté. Reviens ensuite sur ta machine.</p>',
    indice: '<code>ssh eleve@serveur</code>, puis <code>sudo systemctl restart site</code>, puis <code>exit</code>. Regarde l’invite changer.',
    fichiers: { 'chez-moi.txt': 'Ce fichier est sur ta machine\n' }, machine: { distantes: { serveur: { fichiers: { 'la-bas.txt': 'Ce fichier est sur le serveur\n' }, machine: { services: { site: { etat: 'failed', port: 3000, reponse: 'Bienvenue', journal: ['Erreur : réseau absent au démarrage'] } } } } } },
    solution: ['ssh eleve@serveur', 'ls', 'systemctl status site', 'sudo systemctl restart site', 'exit'], attendu: [{ sur: 'serveur', service: ['site', 'active'], message: 'Le service « site » du serveur n’a pas encore redémarré.' }, { hote: 'cours' }] }],
  pieges: String.raw`<ul><li><b>Oublier qu’on est connecté.</b> Vérifie l’invite avant un <code>rm</code> ou un <code>restart</code>.</li>
<li><b>Accepter une alerte sans lire.</b> Si SSH annonce que l’identité du serveur a changé, cherche pourquoi avant de continuer.</li></ul>`,
  questions: [
    { id: 'ou', q: 'L’invite affiche <code>eleve@serveur:~$</code> et tu tapes <code>rm notes.txt</code>. Où le fichier est-il supprimé ?', choix: ['Sur ton ordinateur', 'Sur le serveur', 'Sur les deux'], bonne: 1, explication: 'Après la connexion, toutes les commandes s’exécutent là-bas.' },
    { id: 'cle', q: 'Quelle clé peux-tu déposer sur un serveur ?', choix: ['La clé publique', 'La clé privée', 'Les deux'], bonne: 0, explication: 'La clé privée ne quitte jamais ton ordinateur.' },
    { id: 'sortir', q: 'Comment revenir sur ta machine ?', choix: ['<code>exit</code>', '<code>cd ..</code>', '<code>clear</code>'], bonne: 0, explication: '<code>cd ..</code> change de dossier, mais toujours sur le serveur.' }
  ],
  retenir: ['SSH ouvre un terminal sur une autre machine.', 'L’invite dit toujours où tu es.', 'La clé privée ne se partage jamais.']
});
