COURS.registre.notion({
  id: 'cache', titre: 'Garder une copie : le cache', synonymes: ['cache', 'mise en cache', 'Ctrl+F5', 'vider le cache'],
  theme: 'page-web', niveau: 'intermédiaire', duree: '9 min', avant: ['http', 'demander-donnees', 'objet'],
  resume: 'Tu sauras pourquoi une page montre parfois une ancienne version, et comment l’éviter.',
  html: String.raw`
<p>Aller chercher dix fois la même chose est du temps perdu. On garde donc une copie tout près : c’est un <b>cache</b>.</p>
<div class="analogie"><p>Tu notes le numéro d’un ami sur un papier, pour ne pas ouvrir l’annuaire à chaque appel. C’est rapide… jusqu’au jour où il change de numéro.</p></div>
<h2>Il y en a partout</h2>
<ul><li>Le <b>navigateur</b> garde les images et les scripts d’un site ;</li><li>un <b>intermédiaire</b> placé devant le site peut en garder aussi ;</li><li>un <b>programme</b> garde en mémoire un résultat long à calculer.</li></ul>
<h2>Le danger : une copie périmée</h2>
<p>Le site a changé, mais tu vois encore l’ancien. Sur ton ordinateur, <b>Ctrl + F5</b> recharge la page sans utiliser les copies. Mais on ne peut pas demander cela à chaque visiteur.</p>
<p>Trois solutions existent :</p>
<ol><li>une <b>durée de vie</b> : la copie est jetée après dix minutes, par exemple ;</li><li>une <b>question rapide</b> : « ce fichier a-t-il changé ? ». Le serveur répond <code>304</code>, « non, garde ta copie » ;</li><li>une <b>nouvelle adresse</b> à chaque changement.</li></ol>
<h2>L’astuce de l’adresse</h2>
<pre>&lt;script src="menu.js?v=3fa9c1"&gt;&lt;/script&gt;</pre>
<p>La partie après <code>?v=</code> est une empreinte, calculée à partir du contenu du fichier. Le fichier change ? L’empreinte change, donc l’adresse aussi. Le navigateur n’a aucune copie de cette adresse : il télécharge. On peut alors garder les copies très longtemps, sans risque.</p>`,
  ateliers: [
    { id: 'perime', type: 'javascript', titre: 'Une copie qui périme', consigne: '<p><code>lire</code> doit renvoyer la copie si elle a <b>moins de 10 minutes</b>, et sinon <code>null</code>. Les dates sont en minutes, pour simplifier.</p>', indice: 'L’âge de la copie est <code>maintenant - copie.date</code>. Écris <code>if (maintenant - copie.date &lt; 10) { return copie.valeur; }</code> puis <code>return null;</code>', depart: 'const copie = { valeur: "météo : soleil", date: 100 };\n\nfunction lire(maintenant) {\n  return copie.valeur;\n}\n\nconsole.log(lire(105));\nconsole.log(lire(130));', solution: 'const copie = { valeur: "météo : soleil", date: 100 };\n\nfunction lire(maintenant) {\n  if (maintenant - copie.date < 10) { return copie.valeur; }\n  return null;\n}\n\nconsole.log(lire(105));\nconsole.log(lire(130));', attendu: { tests: [{ expression: 'lire(105)', vaut: 'météo : soleil', message: 'Après 5 minutes, la copie est encore bonne.' }, { expression: 'lire(130)', vaut: null, message: 'Après 30 minutes, la copie est périmée : il faut renvoyer null.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Garder la page principale trop longtemps.</b> C’est elle qui contient les nouvelles adresses. Elle doit être revérifiée à chaque visite.</li>
<li><b>Mettre en cache des données privées.</b> Un intermédiaire pourrait les montrer à quelqu’un d’autre.</li></ul>`,
  questions: [
    { id: 'pourquoi', q: 'À quoi sert un cache ?', choix: ['À éviter de refaire le même travail', 'À protéger un mot de passe', 'À augmenter la taille du disque'], bonne: 0, explication: 'La copie est plus proche, donc plus rapide.' },
    { id: 'ancien', q: 'Après une mise à jour, tu vois encore l’ancienne version du site. Cause probable ?', choix: ['Le site est piraté', 'Le processeur est trop lent', 'Ton navigateur utilise une copie gardée'], bonne: 2, explication: 'Essaie Ctrl + F5.' },
    { id: 'adresse', q: 'Pourquoi ajouter une empreinte à l’adresse d’un fichier ?', choix: ['Pour le chiffrer', 'Pour que l’adresse change quand le contenu change', 'Pour le compresser'], bonne: 1, explication: 'Une nouvelle adresse n’est dans aucun cache.' }
  ],
  retenir: ['Un cache garde une copie pour aller plus vite.', 'Son danger est de montrer une copie périmée.', 'Durée de vie, vérification ou nouvelle adresse règlent le problème.']
});
