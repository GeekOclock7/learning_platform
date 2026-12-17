COURS.registre.notion({
  id: 'authentification', titre: 'Identité et droits', synonymes: ['authentification', 'autorisation', 'rôle'],
  theme: 'securite', niveau: 'débutant', duree: '7 min', avant: ['http', 'condition'],
  resume: 'Tu sauras distinguer « qui es-tu ? » et « as-tu le droit ? », deux questions que tout site doit poser.',
  html: String.raw`
<p>Un site qui contient des données privées pose deux questions à chaque demande :</p>
<ol><li><b>Qui es-tu ?</b> C’est l’<b>authentification</b>. Tu la prouves, par exemple, avec un mot de passe.</li><li><b>As-tu le droit ?</b> C’est l’<b>autorisation</b>. Elle dépend souvent d’un rôle : visiteur, membre, administrateur.</li></ol>
<div class="analogie"><p>Dans une entreprise, ton badge prouve qui tu es. Mais il n’ouvre pas toutes les portes : la salle des coffres reste fermée à la plupart des employés.</p></div>
<p>HTTP a un code pour chaque refus : <code>401</code>, « je ne sais pas qui tu es, connecte-toi », et <code>403</code>, « je sais qui tu es, mais tu n’as pas le droit ».</p>
<h2>Le contrôle se fait sur le serveur</h2>
<p>Cacher un bouton aux visiteurs rend la page plus claire, mais ne protège rien. N’importe qui peut envoyer la demande directement au serveur, sans passer par le bouton. C’est donc le <b>serveur</b> qui doit vérifier, à chaque demande.</p>
<h2>Une deuxième preuve</h2>
<p>Un mot de passe peut être volé. La <b>double authentification</b> demande une deuxième preuve, comme un code affiché sur ton téléphone. Active-la sur tes comptes importants, en commençant par ta messagerie.</p>
<h2>Plusieurs barrières, peu de droits</h2>
<p>Deux principes reviennent partout. La <b>défense en profondeur</b> : on vérifie à l’entrée du site <b>et</b> dans chaque action, car une barrière peut être oubliée. Le <b>moindre privilège</b> : chacun reçoit seulement les droits nécessaires. Un compte volé fait alors moins de dégâts.</p>`,
  ateliers: [{ id: 'garde', type: 'javascript', titre: 'Écrire un gardien', consigne: '<p>La page est réservée aux administrateurs. <code>visiteur</code> vaut <code>null</code> si la personne n’est pas connectée. Renvoie <code>401</code> si elle n’est pas connectée, <code>403</code> si son <code>role</code> n’est pas <code>"admin"</code>, et <code>200</code> sinon.</p>',
    indice: 'Pose les questions dans l’ordre : <code>if (visiteur === null) { return 401; }</code>, puis <code>if (visiteur.role !== "admin") { return 403; }</code>.',
    depart: 'function controler(visiteur) {\n  return 200;\n}\n\nconsole.log(controler(null));\nconsole.log(controler({ nom: "Léa", role: "membre" }));\nconsole.log(controler({ nom: "Noé", role: "admin" }));', solution: 'function controler(visiteur) {\n  if (visiteur === null) { return 401; }\n  if (visiteur.role !== "admin") { return 403; }\n  return 200;\n}\n\nconsole.log(controler(null));\nconsole.log(controler({ nom: "Léa", role: "membre" }));\nconsole.log(controler({ nom: "Noé", role: "admin" }));',
    attendu: { tests: [{ expression: 'controler(null)', vaut: 401, message: 'Une personne non connectée devrait recevoir 401.' }, { expression: 'controler({ role: "membre" })', vaut: 403, message: 'Un simple membre devrait recevoir 403.' }, { expression: 'controler({ role: "admin" })', vaut: 200, message: 'Un administrateur devrait passer.' }] } }],
  pieges: String.raw`<ul><li><b>Vérifier seulement à l’entrée.</b> Chaque adresse sensible doit avoir son contrôle, pas seulement la page de connexion.</li>
<li><b>Croire ce que dit le navigateur.</b> Si la demande contient « je suis admin », le serveur doit le vérifier lui-même.</li></ul>`,
  questions: [
    { id: 'diff', q: 'Tu es connecté, mais une page te répond 403. Pourquoi ?', choix: ['Ton mot de passe est faux', 'Tu n’as pas le droit de la voir', 'La page n’existe pas'], bonne: 1, explication: 'Le site sait qui tu es, mais ton rôle ne suffit pas.' },
    { id: 'bouton', q: 'Cacher le bouton « Supprimer » suffit à protéger la suppression.', vf: false, explication: 'La demande peut être envoyée sans le bouton. Le serveur doit contrôler.' },
    { id: 'double', q: 'La double authentification sert surtout si…', choix: ['ton mot de passe est volé', 'ton écran est petit', 'le site est lent'], bonne: 0, explication: 'Le voleur aurait aussi besoin de la deuxième preuve.' }
  ],
  retenir: ['Authentifier : qui es-tu ? Autoriser : as-tu le droit ?', '401 : pas connecté ; 403 : pas le droit.', 'La vraie protection est toujours sur le serveur.']
});
