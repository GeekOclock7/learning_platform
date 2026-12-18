COURS.registre.notion({
  id: 'virtualisation', titre: 'Un ordinateur dans l’ordinateur', synonymes: ['virtualisation', 'machine virtuelle', 'VM', 'WSL', 'hyperviseur'],
  theme: 'exploitation', niveau: 'intermédiaire', duree: '9 min', avant: ['materiel', 'service'],
  resume: 'Tu sauras ce qu’est une machine virtuelle, et comment Linux peut tourner à l’intérieur de Windows.',
  html: String.raw`
<p>Un logiciel peut faire semblant d’être un ordinateur entier : processeur, mémoire, disque. À l’intérieur, on installe un vrai système. On appelle cela une <b>machine virtuelle</b>, ou <b>VM</b>. Le logiciel qui la fait tourner s’appelle un <b>hyperviseur</b>.</p>
<div class="analogie"><p>Une maison de poupée a ses pièces, ses meubles et ses portes, mais elle tient dans ta chambre. Tu peux la réaménager sans toucher à ta maison.</p></div>
<h2>À quoi ça sert</h2>
<ul><li>faire tourner Linux sur un PC Windows, sans rien effacer ;</li><li>essayer quelque chose de risqué, puis tout jeter ;</li><li>partager un gros serveur entre plusieurs clients : un serveur loué est souvent une VM.</li></ul>
<h2>WSL : Linux dans Windows</h2>
<p>Windows propose <b>WSL</b>, « sous-système Windows pour Linux ». Une seule commande installe un vrai Linux, par exemple Debian :</p>
<pre>wsl --install -d Debian</pre>
<p>On ouvre ensuite un terminal Debian, avec les mêmes commandes que sur un serveur Linux. Les fichiers de Windows y apparaissent dans <code>/mnt/c</code>.</p>
<h2>Ce qu’il faut savoir</h2>
<ul><li>La VM prend de la mémoire. Un petit fichier de réglages, <code>.wslconfig</code>, peut fixer un maximum.</li><li>Lire les fichiers de Windows depuis Linux, dans <code>/mnt/c</code>, est lent. Une base de données s’y trouve mal : on la garde dans les dossiers de Linux.</li><li><code>wsl --shutdown</code> éteint toute la VM, et tous les programmes qui tournaient dedans.</li><li>Pour qu’un service démarre seul, Linux a besoin de systemd, le programme qui lance les services. Sous WSL, il faut parfois l’activer dans un réglage.</li></ul>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Ranger ses données dans le dossier Windows.</b> Depuis Linux, l’accès est lent, et une base ouverte peut s’abîmer.</li>
<li><b>Oublier que la VM s’éteint.</b> Si personne ne s’en sert, Windows peut l’arrêter, et les services avec. Il faut la garder allumée exprès.</li></ul>`,
  questions: [
    { id: 'vm', q: 'Qu’est-ce qu’une machine virtuelle ?', choix: ['Un ordinateur très rapide', 'Un ordinateur simulé par un logiciel', 'Un câble'], bonne: 1, explication: 'On y installe un vrai système, comme sur une machine.' },
    { id: 'wsl', q: 'Que permet WSL ?', choix: ['Faire tourner Linux dans Windows', 'Accélérer Internet', 'Remplacer Windows'], bonne: 0, explication: 'Windows continue de fonctionner à côté.' },
    { id: 'chemin', q: 'Où ranger une base de données utilisée par Linux sous WSL ?', choix: ['Dans /mnt/c', 'Sur le bureau de Windows', 'Dans les dossiers de Linux'], bonne: 2, explication: 'L’accès aux fichiers de Windows est lent et peut abîmer une base ouverte.' }
  ],
  retenir: ['Une machine virtuelle est un ordinateur simulé par un logiciel.', 'WSL fait tourner Linux à l’intérieur de Windows.', 'Les données de Linux restent dans les dossiers de Linux.']
});
