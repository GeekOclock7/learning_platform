COURS.registre.notion({
  id: 'binaire', titre: 'Le binaire : compter avec 0 et 1', synonymes: ['binaire', 'bit', 'octet', 'base 2', 'kilo-octet'],
  theme: 'debuter', niveau: 'débutant', duree: '8 min', avant: ['materiel'],
  resume: 'Tu sauras pourquoi un ordinateur ne connaît que 0 et 1, et ce que veulent dire bit, octet et Mo.',
  html: String.raw`
<p>Dans un ordinateur, chaque petite case de mémoire est soit éteinte, soit allumée. On note cela <b>0</b> ou <b>1</b>. Une case s’appelle un <b>bit</b>. Tout le reste, textes, images, programmes, est écrit avec ces deux chiffres.</p>
<h2>Compter en base 2</h2>
<p>Nous comptons en base 10 : quand on arrive à 9, on passe à la colonne suivante. En binaire, on passe à la colonne suivante dès qu’on dépasse 1. Chaque colonne vaut le double de celle de droite :</p>
<table><tr><th>128</th><th>64</th><th>32</th><th>16</th><th>8</th><th>4</th><th>2</th><th>1</th></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr></table>
<p><code>00001101</code> vaut donc 8 + 4 + 1 = <b>13</b>.</p>
<div class="analogie"><p>Imagine une rangée d’interrupteurs, chacun avec une étiquette : 1, 2, 4, 8… Pour écrire un nombre, tu allumes ceux dont la somme fait ce nombre.</p></div>
<h2>L’octet et ses multiples</h2>
<p>Huit bits font un <b>octet</b> : de 0 à 255, soit 256 valeurs. C’est l’unité des tailles de fichiers.</p>
<table><tr><th>Unité</th><th>Environ</th><th>Exemple</th></tr><tr><td>1 Ko (kilo-octet)</td><td>mille octets</td><td>un petit texte</td></tr><tr><td>1 Mo (méga-octet)</td><td>un million</td><td>une photo</td></tr><tr><td>1 Go (giga-octet)</td><td>un milliard</td><td>un film</td></tr></table>
<p>Attention aux débits : une connexion « 100 Mb/s » compte en <b>bits</b> (petit b). Elle télécharge donc environ 12 Mo par seconde.</p>
<h2>Les nombres à virgule</h2>
<p>Certains nombres à virgule ne s’écrivent pas exactement en binaire, comme 1/3 en base 10. C’est pour cela que <code>0.1 + 0.2</code> donne <code>0.30000000000000004</code> en JavaScript. Pour de l’argent, on compte souvent en centimes, avec des nombres entiers.</p>`,
  ateliers: [
    { id: 'convertir', type: 'javascript', titre: 'Passer en binaire', consigne: '<p>En JavaScript, <code>n.toString(2)</code> écrit un nombre en binaire, et <code>parseInt(texte, 2)</code> fait l’inverse. Complète les deux fonctions.</p>', indice: '<code>return n.toString(2);</code> et <code>return parseInt(texte, 2);</code>', depart: 'function versBinaire(n) {\n  return "";\n}\n\nfunction depuisBinaire(texte) {\n  return 0;\n}\n\nconsole.log(versBinaire(13), depuisBinaire("101"));', solution: 'function versBinaire(n) {\n  return n.toString(2);\n}\n\nfunction depuisBinaire(texte) {\n  return parseInt(texte, 2);\n}\n\nconsole.log(versBinaire(13), depuisBinaire("101"));', attendu: { tests: [{ expression: 'versBinaire(13)', vaut: '1101', message: '13 s’écrit 1101 en binaire.' }, { expression: 'depuisBinaire("101")', vaut: 5, message: '101 en binaire vaut 5.' }, { expression: 'depuisBinaire("11111111")', vaut: 255, message: 'Huit 1 font 255, le plus grand octet.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Confondre bit et octet.</b> Un octet, c’est 8 bits. « Mb » et « Mo » ne sont pas la même chose.</li>
<li><b>Comparer deux nombres à virgule avec <code>===</code>.</b> <code>0.1 + 0.2 === 0.3</code> donne <code>false</code>. Arrondis d’abord, ou compte en entiers.</li></ul>`,
  questions: [
    { id: 'bit', q: 'Qu’est-ce qu’un bit ?', choix: ['Un fichier', 'Une case qui vaut 0 ou 1', 'Un programme'], bonne: 1, explication: 'C’est la plus petite unité d’information.' },
    { id: 'octet', q: 'Combien de bits dans un octet ?', choix: ['2', '4', '8'], bonne: 2, explication: 'Un octet va de 0 à 255.' },
    { id: 'calcul', q: 'Que vaut <code>101</code> en binaire ?', choix: ['5', '101', '3'], bonne: 0, explication: '4 + 0 + 1 = 5.' }
  ],
  retenir: ['Un ordinateur écrit tout avec des 0 et des 1, les bits.', 'Huit bits font un octet.', 'Chaque colonne binaire vaut le double de la précédente.']
});
