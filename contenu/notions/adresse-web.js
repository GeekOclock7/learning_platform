COURS.registre.notion({
  id: 'adresse-web', titre: 'Lire une adresse web', synonymes: ['url', 'lien', 'ancre', 'query string'],
  theme: 'web', niveau: 'débutant', duree: '7 min', avant: ['client-serveur', 'nom-de-domaine', 'langages-web'],
  resume: 'Tu sauras dire à quoi sert chaque morceau d’une adresse.',
  html: String.raw`
<p>Une adresse web s’appelle aussi une <b>URL</b>. Elle désigne une page précise parmi des milliards. Prenons celle-ci :</p>
<pre>https://exemple.fr/livres/3?tri=prix&amp;page=2#avis</pre>
<table><tr><th>Morceau</th><th>Nom</th><th>Rôle</th></tr><tr><td><code>https</code></td><td>protocole</td><td>la façon de parler au serveur</td></tr><tr><td><code>exemple.fr</code></td><td>domaine</td><td>le nom du site</td></tr><tr><td><code>/livres/3</code></td><td>chemin</td><td>la page voulue sur ce site</td></tr><tr><td><code>?tri=prix&amp;page=2</code></td><td>paramètres</td><td>des réglages, séparés par <code>&amp;</code></td></tr><tr><td><code>#avis</code></td><td>ancre</td><td>un endroit dans la page</td></tr></table>
<div class="analogie"><p>C’est comme une adresse postale : le pays, la ville, la rue, le numéro. Chaque morceau précise un peu plus.</p></div>
<h2>Des réglages qu’on partage</h2>
<p>Les paramètres font partie du lien. Si tu envoies <code>?tri=prix</code> à un ami, il voit la même liste, dans le même ordre. L’ancre, elle, reste dans le navigateur : le serveur ne la reçoit jamais.</p>
<h2>Les signes spéciaux</h2>
<p>Un espace ou un accent ne peut pas s’écrire tel quel. Il est <b>encodé</b> : <code>é</code> devient <code>%C3%A9</code>. JavaScript s’en charge avec <code>encodeURIComponent</code>.</p>`,
  ateliers: [
    { id: 'decouper', type: 'javascript', titre: 'Découper une adresse', consigne: '<p><code>new URL</code> découpe une adresse pour toi. Remplace la ligne <code>return</code> de <code>lireTri</code> pour renvoyer la valeur du paramètre <code>tri</code>.</p>', indice: '<code>return u.searchParams.get("tri");</code>', depart: 'function lireTri(adresse) {\n  const u = new URL(adresse);\n  return u.pathname;\n}\n\nconsole.log(lireTri("https://exemple.fr/livres?tri=prix&page=2"));', solution: 'function lireTri(adresse) {\n  const u = new URL(adresse);\n  return u.searchParams.get("tri");\n}\n\nconsole.log(lireTri("https://exemple.fr/livres?tri=prix&page=2"));', attendu: { tests: [{ expression: 'lireTri("https://exemple.fr/livres?tri=prix&page=2")', vaut: 'prix', message: 'Le paramètre « tri » vaut « prix ».' }, { expression: 'lireTri("https://exemple.fr/livres?page=2&tri=titre#haut")', vaut: 'titre', message: 'L’ordre des paramètres ne doit pas compter.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Mettre un secret dans une adresse.</b> Elle reste dans l’historique du navigateur et dans les journaux des serveurs.</li>
<li><b>Croire le nom affiché.</b> Dans <code>exemple.fr.inconnu.example</code>, le vrai domaine est à la fin, juste avant le premier <code>/</code>.</li></ul>`,
  questions: [
    { id: 'chemin', q: 'Dans <code>https://exemple.fr/contact?sujet=aide</code>, quel est le chemin ?', choix: ['<code>exemple.fr</code>', '<code>/contact</code>', '<code>sujet=aide</code>'], bonne: 1, explication: 'Il vient après le domaine et s’arrête au <code>?</code>.' },
    { id: 'ancre', q: 'L’ancre, après <code>#</code>, est envoyée au serveur.', vf: false, explication: 'Elle sert seulement au navigateur, pour aller au bon endroit.' },
    { id: 'secret', q: 'Pourquoi ne pas mettre un mot de passe dans une adresse ?', choix: ['Il resterait dans l’historique et les journaux', 'Il serait trop long', 'Les chiffres sont interdits'], bonne: 0, explication: 'Une adresse se copie et se partage facilement.' }
  ],
  retenir: ['Protocole, domaine, chemin, paramètres, ancre.', 'Les paramètres sont des réglages qui se partagent avec le lien.', 'Jamais de secret dans une adresse.']
});
