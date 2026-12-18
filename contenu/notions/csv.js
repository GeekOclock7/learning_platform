COURS.registre.notion({
  id: 'csv', titre: 'Le format CSV', synonymes: ['csv', 'tableur', 'valeurs séparées par des virgules'],
  theme: 'donnees', niveau: 'débutant', duree: '7 min', avant: ['fichier-dossier', 'texte'],
  resume: 'Tu sauras lire et écrire un tableau en simple texte, que tout tableur sait ouvrir.',
  html: String.raw`
<p>Un tableur range des données en lignes et en colonnes. Pour les échanger entre programmes, le format le plus simple est le <b>CSV</b> : du texte, une ligne par rangée, et un séparateur entre les cases.</p>
<pre>nom,prix,quantité
Lampe,30,2
Chaise,45,4</pre>
<p>La première ligne donne souvent le nom des colonnes. Excel, LibreOffice ou Google Sheets ouvrent ce fichier directement.</p>
<h2>Deux pièges connus</h2>
<ul><li><b>Le séparateur.</b> En France, la virgule sert aux nombres décimaux. Beaucoup de tableurs français attendent donc un point-virgule.</li><li><b>Une case qui contient le séparateur.</b> On la met entre guillemets : <code>"Lampe, bleue",30</code>. Un guillemet à l’intérieur s’écrit deux fois : <code>""</code>.</li></ul>
<div class="analogie"><p>C’est une liste de courses où une virgule sépare chaque article. Si un article contient lui-même une virgule, il faut le mettre entre guillemets pour ne pas tout mélanger.</p></div>
<h2>Les accents</h2>
<p>Si les accents s’affichent mal, le fichier n’a pas été lu dans le bon encodage. On écrit en UTF-8, parfois avec une marque spéciale au début pour certains tableurs.</p>`,
  ateliers: [
    { id: 'exporter', type: 'javascript', titre: 'Écrire un CSV', consigne: '<p>Complète <code>enCsv</code> : une ligne d’en-tête <code>nom;prix</code>, puis une ligne par article, séparées par <code>\\n</code>.</p>', indice: '<code>return ["nom;prix", ...articles.map(a =&gt; a.nom + ";" + a.prix)].join("\\n");</code>', depart: 'function enCsv(articles) {\n  return "";\n}\n\nconsole.log(enCsv([{ nom: "Lampe", prix: 30 }, { nom: "Chaise", prix: 45 }]));', solution: 'function enCsv(articles) {\n  return ["nom;prix", ...articles.map(a => a.nom + ";" + a.prix)].join("\\n");\n}\n\nconsole.log(enCsv([{ nom: "Lampe", prix: 30 }, { nom: "Chaise", prix: 45 }]));', attendu: { tests: [{ expression: 'enCsv([{ nom: "Lampe", prix: 30 }, { nom: "Chaise", prix: 45 }])', vaut: 'nom;prix\nLampe;30\nChaise;45', message: 'On attend l’en-tête puis une ligne par article.' }, { expression: 'enCsv([])', vaut: 'nom;prix', message: 'Sans article, il reste l’en-tête.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Découper chaque ligne à chaque virgule.</b> Une case entre guillemets peut en contenir. Utilise une bibliothèque, ou gère les guillemets.</li>
<li><b>Ouvrir puis réenregistrer sans y penser.</b> Un tableur peut changer « 06 » en « 6 », ou une date en nombre.</li></ul>`,
  questions: [
    { id: 'tableur', q: 'Que contient un fichier CSV ?', choix: ['Du texte, une ligne par rangée', 'Une image', 'Un programme'], bonne: 0, explication: 'C’est pour cela que tant de programmes le lisent.' },
    { id: 'virgule', q: 'Comment écrire une case qui contient une virgule ?', choix: ['On la supprime', 'Entre guillemets', 'En majuscules'], bonne: 1, explication: 'Le séparateur à l’intérieur ne compte plus.' },
    { id: 'guillemets', q: 'En France, un tableur attend souvent un point-virgule comme séparateur.', vf: true, explication: 'La virgule sert déjà aux nombres décimaux.' }
  ],
  retenir: ['Un CSV est un tableau en simple texte.', 'Une case qui contient le séparateur se met entre guillemets.', 'Attention au séparateur et à l’encodage.']
});
