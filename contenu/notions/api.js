COURS.registre.notion({
  id: 'api', titre: 'Les API', synonymes: ['api', 'interface de programmation', 'quota'],
  theme: 'web', niveau: 'débutant', duree: '9 min', avant: ['http', 'json'],
  resume: 'Tu sauras comment un programme demande un service à un autre, et pourquoi il y a souvent une clé et une limite.',
  html: String.raw`
<p>Un site est fait pour les humains : il a des boutons, des images, des couleurs. Un programme n’en a pas besoin, il veut seulement les informations. Une <b>API</b> est une entrée prévue pour les programmes.</p>
<div class="analogie"><p>Au restaurant, tu n’entres pas dans la cuisine. Tu choisis sur la carte et tu passes commande. L’API est cette carte : elle dit ce qu’on peut demander, comment le demander et ce qu’on recevra. Ce qui se passe en cuisine ne te regarde pas.</p></div>
<h2>Un exemple</h2>
<p>Une application météo n’a pas de thermomètre dans chaque ville. Elle interroge l’API d’un service spécialisé :</p>
<pre>GET https://api.exemple.fr/meteo?ville=Lyon</pre>
<p>Le morceau après <code>?</code> précise la demande : la ville est Lyon. La réponse est souvent en JSON :</p>
<pre>{ "ville": "Lyon", "temperature": 18, "pluie": false }</pre>
<p>L’application lit <code>temperature</code> et l’affiche joliment.</p>
<h2>La clé</h2>
<p>Beaucoup d’API demandent une <b>clé</b>, un long code personnel qui indique qui fait la demande. Elle se protège comme un mot de passe : une personne qui la trouve peut se faire passer pour toi.</p>
<h2>Le quota</h2>
<p>Répondre coûte du travail. Le service limite donc souvent le nombre de demandes, par exemple 1 000 par jour. Cette limite s’appelle un <b>quota</b>. Au-delà, l’API répond souvent avec le code <code>429</code>, « trop de demandes ».</p>`,
  ateliers: [{
    id: 'lire-reponse', type: 'javascript', titre: 'Utiliser la réponse d’une API',
    consigne: '<p>La réponse d’une API est déjà rangée sous le nom <code>reponse</code>, grâce à <code>const</code>. Affiche seulement la température. Pour lire une case d’une fiche, écris le nom de la fiche, un point, puis le nom de la case.</p>',
    indice: 'La ville se lit avec <code>reponse.ville</code>. Fais de même avec la case <code>temperature</code>.',
    depart: 'const reponse = { "ville": "Lyon", "temperature": 18, "pluie": false };\nconsole.log(reponse.ville);',
    solution: 'const reponse = { "ville": "Lyon", "temperature": 18, "pluie": false };\nconsole.log(reponse.temperature);', attendu: { sortie: '18' }
  }],
  pieges: String.raw`<ul><li><b>Publier sa clé.</b> Une clé mise en ligne par erreur doit être remplacée chez le service. La supprimer du fichier ne suffit pas, car quelqu’un a pu la copier.</li>
<li><b>Compter sur une réponse parfaite.</b> L’autre service peut être en panne, lent ou changer. Un bon programme prévoit ce cas.</li></ul>`,
  questions: [
    { id: 'role', q: 'À qui s’adresse d’abord une API ?', choix: ['Aux programmes', 'Aux visiteurs d’un site', 'Aux graphistes'], bonne: 0, explication: 'Elle renvoie des informations faciles à utiliser par un programme, sans mise en page.' },
    { id: 'cle', q: 'Ta clé d’API a été publiée par erreur. Que faut-il faire ?', choix: ['La supprimer du fichier, cela suffit', 'La remplacer par une nouvelle chez le service', 'Attendre'], bonne: 1, explication: 'Elle a pu être copiée. Il faut que l’ancienne ne fonctionne plus.' },
    { id: 'quota', q: 'Une API répond <code>429</code>. Que se passe-t-il ?', choix: ['La page n’existe pas', 'Il y a eu trop de demandes', 'La réponse est vide'], bonne: 1, explication: 'Le quota ou la vitesse maximale est dépassé. Il faut attendre ou faire moins de demandes.' }
  ],
  retenir: ['Une API permet à un programme de demander un service à un autre.', 'Une clé d’API se protège comme un mot de passe.', 'Un quota limite le nombre de demandes.']
});
