COURS.registre.notion({
  id: 'chemin', titre: 'Les chemins', synonymes: ['chemin', 'path', 'dossier courant'],
  theme: 'terminal', niveau: 'débutant', duree: '10 min', avant: ['fichier-dossier', 'terminal'],
  resume: 'Tu sauras lire et écrire l’adresse d’un fichier, sous Linux comme sous Windows.',
  html: String.raw`
<p>Un <b>chemin</b> est l’adresse d’un fichier ou d’un dossier. Il cite les dossiers à traverser, dans l’ordre, séparés par une barre.</p>
<table><tr><th>Système</th><th>Exemple</th><th>Séparateur</th></tr>
<tr><td>Linux</td><td><code>/home/eleve/Vacances/plage.jpg</code></td><td><code>/</code></td></tr>
<tr><td>Windows</td><td><code>C:\Users\eleve\Vacances\plage.jpg</code></td><td><code>\</code></td></tr></table>
<p>Le premier se lit : « dans <code>home</code>, dans <code>eleve</code>, dans <code>Vacances</code>, le fichier <code>plage.jpg</code> ».</p>
<h2>Le dossier courant</h2>
<p>Un terminal est toujours placé quelque part : c’est le <b>dossier courant</b>. La commande <code>pwd</code> l’affiche. Sans autre précision, tes commandes agissent dans ce dossier.</p>
<h2>Chemin absolu ou relatif</h2>
<div class="analogie"><p>« 12 rue des Lilas, Lyon » fonctionne d’où que tu viennes : c’est un chemin <b>absolu</b>. « Deuxième porte à gauche » dépend de l’endroit où tu es : c’est un chemin <b>relatif</b>.</p></div>
<ul><li>Un chemin <b>absolu</b> part du tout début : <code>/</code> sous Linux, <code>C:\</code> sous Windows.</li>
<li>Un chemin <b>relatif</b> part du dossier courant : <code>Vacances/plage.jpg</code>.</li></ul>
<h2>Trois raccourcis</h2>
<table><tr><th>Signe</th><th>Veut dire</th></tr>
<tr><td><code>.</code></td><td>le dossier courant</td></tr><tr><td><code>..</code></td><td>le dossier juste au-dessus</td></tr>
<tr><td><code>~</code></td><td>ton dossier personnel, celui où tes fichiers sont rangés</td></tr></table>
<p>Dans l’invite <code>eleve@cours:~$</code>, le <code>~</code> te dit donc où tu es : chez toi.</p>
<p>Pour aller dans un dossier, on tape <code>cd</code> suivi de son chemin. Essaie.</p>`,
  ateliers: [
    { id: 'linux', type: 'terminal', systeme: 'linux', titre: 'Suivre un chemin sous Linux',
      consigne: '<p>Va dans le dossier <code>Lyon</code>, rangé dans <code>Vacances</code>. Utilise <code>cd</code> suivi du chemin.</p>',
      indice: 'Écris les deux dossiers dans l’ordre, séparés par une barre <code>/</code> : <code>Vacances/Lyon</code>. Attention à la majuscule.',
      fichiers: { 'Vacances/Lyon/plan.txt': 'Place Bellecour\n', 'Vacances/Nice/': null }, solution: ['cd Vacances/Lyon'], attendu: [{ dossier: 'Vacances/Lyon' }], bravo: 'Regarde l’invite : elle montre ton nouveau dossier courant.' },
    { id: 'windows', type: 'terminal', systeme: 'powershell', titre: 'Revenir sur ses pas sous Windows',
      consigne: '<p>Tu es dans <code>Vacances\\Lyon</code>. Va dans le dossier voisin, <code>Nice</code>. Il faut remonter, puis redescendre.</p>',
      indice: '<code>..</code> remonte d’un dossier. Tu peux tout écrire d’un coup : <code>..\\Nice</code>.',
      fichiers: { 'Vacances/Lyon/': null, 'Vacances/Nice/': null }, depart: 'Vacances/Lyon', solution: ['cd ..\\Nice'], attendu: [{ dossier: 'Vacances/Nice' }] }
  ],
  pieges: String.raw`<ul><li><b>Les espaces.</b> <code>cd mes photos</code> est compris comme deux noms. Ajoute des guillemets : <code>cd "mes photos"</code>.</li>
<li><b>Les majuscules.</b> Linux distingue <code>Photos</code> et <code>photos</code>. Windows, non.</li>
<li><b>Une barre de trop au début.</b> <code>/Vacances</code> cherche tout en haut de l’ordinateur, pas dans ton dossier courant.</li></ul>`,
  questions: [
    { id: 'absolu', q: 'Lequel est un chemin absolu ?', choix: ['<code>Vacances/plage.jpg</code>', '<code>../plage.jpg</code>', '<code>/home/eleve/plage.jpg</code>'], bonne: 2, explication: 'Il commence par <code>/</code>, le point de départ de tout Linux. Il fonctionne donc depuis n’importe où.' },
    { id: 'parent', q: 'Tu es dans <code>/home/eleve/Photos</code> et tu tapes <code>cd ..</code>. Où arrives-tu ?', choix: ['<code>/home/eleve</code>', '<code>/home</code>', '<code>/home/eleve/Photos</code>'], bonne: 0, explication: '<code>..</code> désigne le dossier juste au-dessus : on remonte d’un seul niveau.' },
    { id: 'espaces', q: 'Comment entrer dans le dossier <code>mes notes</code> ?', choix: ['<code>cd mes notes</code>', '<code>cd "mes notes"</code>', '<code>cd mes/notes</code>'], bonne: 1, explication: 'Les guillemets indiquent que l’espace fait partie du nom.' },
    { id: 'casse', q: 'Sous Linux, <code>Notes</code> et <code>notes</code> sont deux noms différents.', vf: true, explication: 'Linux tient compte des majuscules, contrairement à Windows.' }
  ],
  retenir: ['Un chemin est l’adresse d’un fichier ; il peut être absolu ou partir du dossier courant.', '<code>..</code> remonte d’un dossier, <code>~</code> ramène chez toi.', 'Un nom avec un espace se met entre guillemets.']
});
