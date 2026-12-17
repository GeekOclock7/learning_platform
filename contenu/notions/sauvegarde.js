COURS.registre.notion({
  id: 'sauvegarde', titre: 'Sauvegarder et restaurer', synonymes: ['backup', 'restauration', 'rotation'],
  theme: 'exploitation', niveau: 'débutant', duree: '8 min', avant: ['modifier-fichiers'],
  resume: 'Tu sauras faire des copies qui te sauveront vraiment le jour où tu en auras besoin.',
  html: String.raw`
<p>Un disque tombe en panne, un fichier est effacé, un ordinateur est volé. La question n’est pas de savoir si cela arrivera, mais quand. Une <b>sauvegarde</b> est une copie qui permet de repartir.</p>
<h2>La règle 3-2-1</h2>
<ul><li><b>3</b> exemplaires des données, l’original compris ;</li><li>sur <b>2</b> supports différents, par exemple l’ordinateur et un disque externe ;</li><li>dont <b>1</b> ailleurs, chez un proche ou en ligne.</li></ul>
<div class="analogie"><p>Garder le double de tes clés… à l’intérieur de la maison n’aide pas quand la porte est fermée. Une copie sur le même disque, c’est pareil.</p></div>
<h2>Garder plusieurs dates</h2>
<p>Si un fichier a été abîmé mardi et que tu t’en aperçois vendredi, la copie de jeudi est abîmée aussi. On garde donc plusieurs dates : chaque jour pour les deux dernières semaines, puis une par semaine, puis une par mois. C’est la <b>rotation</b>.</p>
<h2>Essayer de restaurer</h2>
<p>Une sauvegarde jamais essayée est un espoir, pas une sécurité. <b>Restaurer</b>, c’est remettre une copie en place. Fais-le une fois, sur un fichier de test, avant d’en avoir besoin.</p>
<h2>Tout n’a pas besoin d’être copié</h2>
<p>Un programme se réinstalle. Tes photos, tes textes et tes données, non. Commence par ce qui ne peut pas être recréé.</p>`,
  ateliers: [{ id: 'restaurer', type: 'terminal', systeme: 'linux', titre: 'Retrouver la bonne version', consigne: '<p><code>recettes.txt</code> est abîmé. Cherche dans <code>sauvegardes</code> la copie <b>la plus récente encore bonne</b>, c’est-à-dire celle qui contient les trois recettes, puis remets-la à la place du fichier abîmé.</p>',
    indice: 'Lis chaque copie avec <code>cat sauvegardes/lundi/recettes.txt</code>, puis mardi et mercredi. Copie ensuite la bonne : <code>cp sauvegardes/mardi/recettes.txt recettes.txt</code>.',
    fichiers: { 'recettes.txt': '@@##\n', 'sauvegardes/lundi/recettes.txt': 'Soupe\nTarte\n', 'sauvegardes/mardi/recettes.txt': 'Soupe\nTarte\nCrêpes\n', 'sauvegardes/mercredi/recettes.txt': '@@##\n' },
    solution: ['cat sauvegardes/mercredi/recettes.txt', 'cat sauvegardes/mardi/recettes.txt', 'cp sauvegardes/mardi/recettes.txt recettes.txt'], attendu: [{ contient: ['recettes.txt', 'Soupe\nTarte\nCrêpes'] }], bravo: 'La copie de mercredi était déjà abîmée : garder plusieurs dates t’a sauvé.' }],
  pieges: String.raw`<ul><li><b>La synchronisation n’est pas une sauvegarde.</b> Si tu effaces un fichier dans un dossier synchronisé, il disparaît partout. Certains services gardent une corbeille, pour un temps limité.</li>
<li><b>Une sauvegarde qui échoue en silence.</b> Vérifie régulièrement la date de la dernière copie, ou reçois une alerte.</li></ul>`,
  questions: [
    { id: 'meme', q: 'Une copie sur le même disque que l’original protège d’une panne du disque.', vf: false, explication: 'Les deux seraient perdues ensemble.' },
    { id: 'essai', q: 'Comment savoir si une sauvegarde est bonne ?', choix: ['Elle existe', 'On a réussi à la restaurer', 'Elle est récente'], bonne: 1, explication: 'Une copie peut exister et être incomplète ou illisible.' },
    { id: 'dates', q: 'Pourquoi garder plusieurs dates ?', choix: ['Pour remplir le disque', 'Parce qu’on découvre parfois le problème plus tard', 'Pour aller plus vite'], bonne: 1, explication: 'La copie d’hier peut déjà contenir l’erreur.' }
  ],
  retenir: ['3 exemplaires, 2 supports, 1 ailleurs.', 'Garde plusieurs dates.', 'Essaie de restaurer avant d’en avoir besoin.']
});
