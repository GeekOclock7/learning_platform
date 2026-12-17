COURS.registre.notion({
  id: 'port', titre: 'Le port', synonymes: ['numéro de port'],
  theme: 'web', niveau: 'débutant', duree: '6 min', avant: ['adresse-ip'],
  resume: 'Tu sauras à quoi sert le nombre après les deux-points dans une adresse comme http://localhost:3000.',
  html: String.raw`
<p>Une machine peut faire tourner plusieurs programmes qui attendent des demandes : un site, une messagerie, un jeu. L’adresse IP mène à la machine, mais à quel programme donner la demande ? C’est le rôle du <b>port</b>, un nombre de 1 à 65535.</p>
<div class="analogie"><p>L’adresse IP est celle de l’immeuble. Le port est le numéro de la porte. Derrière chaque porte, un programme attend.</p></div>
<h2>Le lire dans une adresse</h2>
<pre>http://localhost:3000</pre>
<ul><li><code>http://</code> : la façon de parler ;</li><li><code>localhost</code> : la machine, ici la tienne ;</li><li><code>:3000</code> : le port, après les deux-points.</li></ul>
<p>On dit que le programme <b>écoute</b> sur le port 3000.</p>
<h2>Pourquoi on ne le voit presque jamais</h2>
<p>Les sites web utilisent des ports habituels : <b>80</b> pour <code>http://</code> et <b>443</b> pour <code>https://</code>. Le navigateur les ajoute lui-même. <code>https://exemple.fr</code> veut donc dire <code>https://exemple.fr:443</code>.</p>`,
  ateliers: [{
    id: 'reglage', type: 'terminal', systeme: 'linux', titre: 'Sur quel port écoute ce programme ?',
    consigne: '<p>Le réglage d’un petit site est dans <code>site/reglages.txt</code>. Affiche la ligne qui indique son port.</p>',
    indice: 'Tu peux lire tout le fichier avec <code>cat site/reglages.txt</code>, ou chercher le mot avec <code>grep port site/reglages.txt</code>.',
    fichiers: { 'site/reglages.txt': 'nom = Mon petit site\nport = 8080\nlangue = fr\n' }, solution: ['grep port site/reglages.txt'], attendu: [{ affiche: 'port = 8080' }], bravo: 'Sur cette machine, le site s’ouvrirait avec http://localhost:8080.'
  }],
  pieges: String.raw`<ul><li><b>Un port déjà pris.</b> Deux programmes ne peuvent normalement pas écouter sur le même port. Le second affiche une erreur comme <code>EADDRINUSE</code>, « adresse déjà utilisée ».</li>
<li><b>Oublier le port.</b> Si un site écoute sur le port 3000, <code>http://localhost</code> seul frappe à la porte 80 et ne trouve personne.</li></ul>`,
  questions: [
    { id: 'lire', q: 'Dans <code>http://localhost:8080</code>, quel est le port ?', choix: ['<code>localhost</code>', '<code>8080</code>', '<code>http</code>'], bonne: 1, explication: 'Le port est le nombre placé après les deux-points.' },
    { id: 'https', q: 'Quel port utilise <code>https://</code> si rien n’est précisé ?', choix: ['80', '443', '3000'], bonne: 1, explication: '443 est le port habituel de HTTPS. 80 est celui de HTTP.' },
    { id: 'pris', q: 'Ton programme annonce que le port 3000 est déjà utilisé. Que faire ?', choix: ['Acheter un autre ordinateur', 'Arrêter l’autre programme, ou choisir un autre port', 'Changer d’adresse IP'], bonne: 1, explication: 'Une porte ne peut servir qu’à un programme à la fois. Souvent, une ancienne copie du même programme tourne encore.' }
  ],
  retenir: ['L’adresse IP mène à la machine, le port au bon programme.', 'Le port est écrit après les deux-points.', '80 pour HTTP et 443 pour HTTPS sont ajoutés automatiquement.']
});
