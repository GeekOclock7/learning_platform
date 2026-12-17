COURS.registre.notion({
  id: 'compression', titre: 'Réduire la taille : la compression', synonymes: ['gzip', 'zip', 'archive', 'tar.gz'],
  theme: 'page-web', niveau: 'débutant', duree: '7 min', avant: ['http', 'boucle'],
  resume: 'Tu sauras pourquoi un fichier compressé est plus petit, et quand c’est utile.',
  html: String.raw`
<p>Un texte se répète beaucoup. <b>Compresser</b>, c’est écrire ces répétitions de façon plus courte, puis les retrouver à l’identique.</p>
<div class="analogie"><p>Au lieu de dicter « bleu, bleu, bleu, bleu, rouge », tu dis « quatre bleus, un rouge ». C’est plus court, et rien n’est perdu.</p></div>
<h2>Deux familles</h2>
<table><tr><th>Famille</th><th>On retrouve…</th><th>Exemples</th></tr><tr><td>Sans perte</td><td>exactement l’original</td><td>ZIP, gzip, PNG</td></tr><tr><td>Avec perte</td><td>une version très proche</td><td>JPEG, MP3</td></tr></table>
<p>Un programme ou une base de données ne supporte aucune perte : un seul signe faux, et tout est abîmé.</p>
<h2>Sur le web</h2>
<p>Un serveur peut compresser ses réponses avec <b>gzip</b>. Le navigateur annonce dans sa demande qu’il sait les lire, et les décompresse tout seul. Un fichier JavaScript devient souvent trois ou quatre fois plus léger : la page arrive plus vite, surtout sur un téléphone.</p>
<h2>Plusieurs fichiers en un</h2>
<p>Une <b>archive</b> regroupe un dossier entier dans un seul fichier. Sous Windows, c’est un <code>.zip</code>. Sous Linux, on voit souvent <code>.tar.gz</code> : <code>tar</code> regroupe, <code>gz</code> compresse.</p>`,
  ateliers: [
    { id: 'repetitions', type: 'javascript', titre: 'Compter les répétitions', consigne: '<p><code>compresser("aaab")</code> doit donner <code>"a3b1"</code> : chaque lettre, suivie du nombre de fois où elle se répète. Complète la ligne qui manque.</p>', indice: 'Quand la lettre suivante est différente, ajoute la lettre et son compte : <code>resultat = resultat + texte[i] + compte;</code> puis remets <code>compte = 1;</code>', depart: 'function compresser(texte) {\n  let resultat = "", compte = 1;\n  for (let i = 0; i < texte.length; i++) {\n    if (texte[i] === texte[i + 1]) {\n      compte++;\n    } else {\n      // À compléter\n    }\n  }\n  return resultat;\n}\n\nconsole.log(compresser("aaab"));', solution: 'function compresser(texte) {\n  let resultat = "", compte = 1;\n  for (let i = 0; i < texte.length; i++) {\n    if (texte[i] === texte[i + 1]) {\n      compte++;\n    } else {\n      resultat = resultat + texte[i] + compte;\n      compte = 1;\n    }\n  }\n  return resultat;\n}\n\nconsole.log(compresser("aaab"));', attendu: { tests: [{ expression: 'compresser("aaab")', vaut: 'a3b1', message: '« aaab » devrait donner « a3b1 ».' }, { expression: 'compresser("zzzzzzoo")', vaut: 'z6o2', message: '« zzzzzzoo » devrait donner « z6o2 ».' }] } }
  ],
  pieges: String.raw`<ul><li><b>Compresser une photo JPEG dans un ZIP.</b> Elle est déjà compressée : tu ne gagneras presque rien.</li>
<li><b>Croire qu’un ZIP protège.</b> Compresser n’est pas chiffrer. Sans mot de passe, n’importe qui peut l’ouvrir.</li></ul>`,
  questions: [
    { id: 'perte', q: 'Pourquoi un programme doit-il être compressé sans perte ?', choix: ['Un seul signe changé peut le casser', 'C’est plus rapide', 'Les programmes sont petits'], bonne: 0, explication: 'Il faut retrouver exactement l’original.' },
    { id: 'deja', q: 'Tu mets une photo JPEG dans un ZIP. Elle devient…', choix: ['dix fois plus petite', 'à peine plus petite', 'illisible'], bonne: 1, explication: 'Les répétitions ont déjà été retirées.' },
    { id: 'archive', q: 'Une archive regroupe plusieurs fichiers en un seul.', vf: true, explication: 'C’est pratique pour copier ou envoyer un dossier.' }
  ],
  retenir: ['Compresser, c’est écrire les répétitions plus court.', 'Sans perte pour les données, avec perte pour les photos et le son.', 'Compresser n’est pas protéger.']
});
