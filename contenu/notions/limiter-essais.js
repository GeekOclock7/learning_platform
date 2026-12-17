COURS.registre.notion({
  id: 'limiter-essais', titre: 'Limiter les essais', synonymes: ['force brute', 'rate limit'],
  theme: 'securite', niveau: 'débutant', duree: '6 min', avant: ['authentification'],
  resume: 'Tu sauras comment un site ralentit ceux qui essaient des milliers de mots de passe.',
  html: String.raw`
<p>Un programme peut essayer des milliers de mots de passe par minute. C’est une attaque par <b>force brute</b>. Un site la ralentit en comptant les essais.</p>
<div class="analogie"><p>Ta carte bancaire est bloquée après trois codes faux. Le voleur ne peut pas essayer les 10 000 possibilités.</p></div>
<h2>Compter sur une période</h2>
<p>La règle a deux parties : un <b>nombre</b> et une <b>durée</b>. Par exemple, 6 essais par 20 minutes. Au-delà, le serveur répond <code>429</code>, « trop de demandes », sans même vérifier le mot de passe.</p>
<p>On peut compter par adresse IP, par nom de compte, ou les deux. Compter seulement par adresse ne suffit pas : un attaquant peut en utiliser beaucoup.</p>
<h2>Ne rien révéler</h2>
<p>Le message « mot de passe incorrect » confirme que le compte existe. « Identifiants incorrects » ne dit rien de plus. Moins un message en apprend, mieux c’est.</p>
<h2>Ta part</h2>
<p>Choisis un mot de passe <b>long</b> et <b>différent pour chaque site</b>. Un gestionnaire de mots de passe les retient pour toi. Ainsi, une fuite sur un site ne donne pas accès aux autres.</p>
<h2>Une fenêtre qui glisse</h2>
<p>Comment compter « 6 essais par 20 minutes » ? On garde l’heure de chaque essai. À chaque nouvelle demande, on jette les heures trop anciennes, puis on compte celles qui restent. C’est une <b>fenêtre glissante</b>.</p>
<p>On compte l’essai <b>avant</b> de vérifier le mot de passe. Sinon, cent demandes envoyées au même instant passeraient toutes. L’en-tête <code>Retry-After</code> peut dire au visiteur dans combien de secondes réessayer.</p>
<p>Attention aux limites trop basses : dans une école, beaucoup de personnes partagent la même adresse.</p>`,
  ateliers: [{ id: 'compteur', type: 'javascript', titre: 'Bloquer après 3 échecs', consigne: '<p>Complète <code>essayer</code> : si <code>echecs</code> vaut déjà 3 ou plus, elle renvoie <code>"bloqué"</code>, <b>même avec le bon mot de passe</b>.</p>',
    indice: 'La vérification doit venir en premier : <code>if (echecs &gt;= 3) { return "bloqué"; }</code>',
    depart: 'let echecs = 0;\n\nfunction essayer(motDePasse) {\n  if (motDePasse === "bon") { return "entré"; }\n  echecs = echecs + 1;\n  return "refusé";\n}\n\nconst r = [essayer("a"), essayer("b"), essayer("c"), essayer("bon")];\nconsole.log(r);', solution: 'let echecs = 0;\n\nfunction essayer(motDePasse) {\n  if (echecs >= 3) { return "bloqué"; }\n  if (motDePasse === "bon") { return "entré"; }\n  echecs = echecs + 1;\n  return "refusé";\n}\n\nconst r = [essayer("a"), essayer("b"), essayer("c"), essayer("bon")];\nconsole.log(r);',
    attendu: { tests: [{ expression: 'r', vaut: ['refusé', 'refusé', 'refusé', 'bloqué'], message: 'Après trois refus, le quatrième essai devrait être bloqué.' }] } }],
  pieges: String.raw`<ul><li><b>Bloquer pour toujours.</b> Quelqu’un pourrait bloquer ton compte exprès. Un blocage temporaire suffit.</li>
<li><b>Oublier les autres portes.</b> « Mot de passe oublié » doit être limité aussi.</li></ul>`,
  questions: [
    { id: 'brute', q: 'Une attaque par force brute consiste à…', choix: ['casser le serveur avec un marteau', 'essayer un très grand nombre de mots de passe', 'voler un téléphone'], bonne: 1, explication: 'Elle compte sur la vitesse. Limiter les essais la rend inutile.' },
    { id: 'message', q: 'Quel message en dit le moins à un attaquant ?', choix: ['« Ce compte n’existe pas »', '« Mot de passe incorrect »', '« Identifiants incorrects »'], bonne: 2, explication: 'Il ne dit pas si le compte existe.' },
    { id: 'unique', q: 'Pourquoi un mot de passe différent par site ?', choix: ['Pour faire travailler sa mémoire', 'Pour qu’une fuite n’ouvre pas tous tes comptes', 'C’est obligatoire'], bonne: 1, explication: 'Les voleurs essaient les mots de passe volés sur beaucoup d’autres sites.' }
  ],
  retenir: ['On limite le nombre d’essais sur une durée.', 'Un message d’erreur ne doit rien révéler.', 'Un mot de passe long et unique par site.']
});
