COURS.registre.notion({
  id: 'recevoir-fichiers', titre: 'Recevoir un fichier sans risque', synonymes: ['upload', 'téléversement', 'signature de fichier', 'type mime'],
  theme: 'securite', niveau: 'avancé', duree: '8 min', avant: ['validation', 'fichier-dossier', 'http'],
  resume: 'Tu sauras accepter une image d’un visiteur sans lui faire confiance.',
  html: String.raw`
<p>Un membre envoie une photo. Son nom est <code>chat.jpg</code>. Mais le nom ne prouve rien : on peut renommer n’importe quel fichier. Un serveur prudent vérifie le <b>contenu</b>.</p>
<h2>Les premiers octets</h2>
<p>Un fichier est une suite de nombres, les <b>octets</b>. La plupart des formats commencent toujours par les mêmes. C’est leur <b>signature</b> :</p>
<table><tr><th>Format</th><th>Début du fichier</th></tr><tr><td>PNG</td><td><code>89 50 4E 47</code></td></tr><tr><td>JPEG</td><td><code>FF D8 FF</code></td></tr></table>
<p>Ces nombres sont écrits en <b>hexadécimal</b>, avec 16 signes, de 0 à 9 puis de A à F. En JavaScript, ils commencent par <code>0x</code> : <code>0x89</code> vaut 137.</p>
<div class="analogie"><p>Un colis porte l’étiquette « livres ». Au contrôle, on l’ouvre quand même.</p></div>
<h2>Cinq précautions</h2>
<ol><li>Limiter la <b>taille</b>, avant de tout lire ;</li><li>reconnaître le format par ses premiers octets ;</li><li>donner au fichier un <b>nouveau nom</b>, tiré au hasard ;</li><li>le ranger dans un dossier où rien ne s’exécute ;</li><li>vérifier le droit de le voir avant de l’envoyer à quelqu’un.</li></ol>
<p>Pourquoi un nouveau nom ? Un nom comme <code>../../reglages.txt</code> pourrait sortir du dossier prévu, et remplacer un fichier du site.</p>`,
  ateliers: [
    { id: 'octets', type: 'javascript', titre: 'Reconnaître une image', consigne: '<p>Complète <code>formatDe</code> : elle reçoit les premiers octets et renvoie <code>"png"</code>, <code>"jpeg"</code>, ou <code>null</code> si le format est inconnu.</p>', indice: 'Pour le JPEG : <code>if (o[0] === 0xFF &amp;&amp; o[1] === 0xD8 &amp;&amp; o[2] === 0xFF) { return "jpeg"; }</code>', depart: 'function formatDe(o) {\n  if (o[0] === 0x89 && o[1] === 0x50 && o[2] === 0x4E && o[3] === 0x47) { return "png"; }\n  // À compléter pour le JPEG\n  return "png";\n}\n\nconsole.log(formatDe([0xFF, 0xD8, 0xFF, 0xE0]));', solution: 'function formatDe(o) {\n  if (o[0] === 0x89 && o[1] === 0x50 && o[2] === 0x4E && o[3] === 0x47) { return "png"; }\n  if (o[0] === 0xFF && o[1] === 0xD8 && o[2] === 0xFF) { return "jpeg"; }\n  return null;\n}\n\nconsole.log(formatDe([0xFF, 0xD8, 0xFF, 0xE0]));', attendu: { tests: [{ expression: 'formatDe([0x89, 0x50, 0x4E, 0x47])', vaut: 'png', message: 'Ces octets sont ceux d’un PNG.' }, { expression: 'formatDe([0xFF, 0xD8, 0xFF, 0xE0])', vaut: 'jpeg', message: 'Ces octets sont ceux d’un JPEG.' }, { expression: 'formatDe([0x4D, 0x5A, 0x90, 0x00])', vaut: null, message: 'Un format inconnu doit donner null.' }] }, bravo: 'Le dernier exemple est le début d’un programme Windows : il aurait pu s’appeler « photo.png ».' }
  ],
  pieges: String.raw`<ul><li><b>Croire le type annoncé par le navigateur.</b> Il vient du visiteur, comme le reste.</li>
<li><b>Accepter tous les formats.</b> Énumère ceux dont tu as besoin, et refuse les autres.</li></ul>`,
  questions: [
    { id: 'extension', q: 'Un fichier se nomme <code>photo.png</code>. Est-ce forcément une image ?', choix: ['Oui, l’extension le prouve', 'Non, il faut regarder son contenu', 'Oui, s’il est petit'], bonne: 1, explication: 'Le nom se change en une seconde.' },
    { id: 'nom', q: 'Il vaut mieux choisir soi-même le nom du fichier gardé.', vf: true, explication: 'Un nom piégé pourrait viser un autre dossier.' },
    { id: 'taille', q: 'Pourquoi limiter la taille ?', choix: ['Pour ne pas remplir la mémoire ou le disque', 'Pour que l’image soit nette', 'Pour aider le visiteur'], bonne: 0, explication: 'Un seul envoi énorme pourrait bloquer le serveur.' }
  ],
  retenir: ['Le nom d’un fichier ne prouve rien.', 'Les premiers octets indiquent le vrai format.', 'Taille limitée, nom choisi par le serveur.']
});
