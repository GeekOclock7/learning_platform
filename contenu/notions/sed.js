COURS.registre.notion({
  id: 'sed', titre: 'Remplacer du texte depuis le terminal', synonymes: ['sed', 'rechercher et remplacer', 'sed -i'],
  theme: 'terminal', niveau: 'intermédiaire', duree: '7 min', avant: ['tube-redirection', 'expression-reguliere'],
  resume: 'Tu sauras lire une commande sed, qui modifie un fichier sans l’ouvrir.',
  html: String.raw`
<p>Changer un mot dans un fichier, c’est facile dans un éditeur. Mais dans un script, ou sur un serveur sans écran ? La commande <b>sed</b> le fait en une ligne.</p>
<pre>sed 's/chat/chien/' animaux.txt</pre>
<p>Lis-la ainsi : <code>s</code> pour « substituer », puis ce qu’on cherche, puis ce qu’on met à la place, entre des barres. Le résultat s’affiche. Le fichier, lui, ne change pas.</p>
<h2>Les options à connaître</h2>
<table><tr><th>Écriture</th><th>Effet</th></tr><tr><td><code>s/a/b/</code></td><td>remplace le premier <code>a</code> de chaque ligne</td></tr><tr><td><code>s/a/b/g</code></td><td>remplace <b>tous</b> les <code>a</code></td></tr><tr><td><code>sed -i</code></td><td>modifie directement le fichier</td></tr><tr><td><code>s#a#b#</code></td><td>la même chose avec un autre séparateur, pratique quand le texte contient des barres</td></tr></table>
<p>Le motif cherché est une expression régulière : <code>.</code> veut dire « n’importe quel signe ».</p>
<h2>Un usage courant</h2>
<p>Un modèle contient des trous comme <code>__DOSSIER__</code>. Un script les remplit :</p>
<pre>sed "s#__DOSSIER__#/home/eleve/site#g" modele.service &gt; site.service</pre>
<p>Le modèle reste intact, et le résultat va dans un nouveau fichier.</p>`,
  ateliers: [
    { id: 'remplir', type: 'javascript', titre: 'Remplir un modèle', consigne: '<p>JavaScript fait la même chose que sed avec <code>replace</code>. Complète <code>remplir</code> pour remplacer <b>tous</b> les <code>__NOM__</code> par le nom reçu.</p>', indice: 'Avec le drapeau <code>g</code>, comme pour sed : <code>return modele.replace(/__NOM__/g, nom);</code>', depart: 'function remplir(modele, nom) {\n  return modele.replace("__NOM__", nom);\n}\n\nconsole.log(remplir("Bonjour __NOM__, au revoir __NOM__", "Léa"));', solution: 'function remplir(modele, nom) {\n  return modele.replace(/__NOM__/g, nom);\n}\n\nconsole.log(remplir("Bonjour __NOM__, au revoir __NOM__", "Léa"));', attendu: { tests: [{ expression: 'remplir("Bonjour __NOM__, au revoir __NOM__", "Léa")', vaut: 'Bonjour Léa, au revoir Léa', message: 'Les deux trous doivent être remplis.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Lancer <code>sed -i</code> sans essayer.</b> Il modifie le fichier tout de suite. Essaie d’abord sans <code>-i</code>, et regarde le résultat.</li>
<li><b>Oublier les signes spéciaux.</b> <code>s/1.5/2/</code> remplace aussi « 105 », car le point veut dire « n’importe quel signe ».</li></ul>`,
  questions: [
    { id: 's', q: 'Que fait <code>sed \'s/a/b/\' f.txt</code> ?', choix: ['Il affiche le texte avec le premier a de chaque ligne remplacé', 'Il supprime le fichier', 'Il trie les lignes'], bonne: 0, explication: 'Le fichier lui-même ne change pas.' },
    { id: 'sauver', q: 'Comment modifier directement le fichier ?', choix: ['Avec <code>-g</code>', 'Avec <code>-i</code>', 'Avec <code>&gt;&gt;</code>'], bonne: 1, explication: 'À utiliser après avoir vérifié le résultat.' },
    { id: 'tous', q: 'À quoi sert le <code>g</code> final ?', choix: ['À garder le fichier', 'À remplacer toutes les occurrences, pas seulement la première', 'À aller plus vite'], bonne: 1, explication: 'Sans lui, seule la première de chaque ligne change.' }
  ],
  retenir: ['<code>sed \'s/cherché/remplacé/\'</code> remplace du texte.', '<code>g</code> remplace tout, <code>-i</code> modifie le fichier.', 'Essaie toujours sans <code>-i</code> d’abord.']
});
