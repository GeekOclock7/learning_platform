COURS.registre.notion({
  id: 'jeton-signe', titre: 'Signer une information', synonymes: ['hmac', 'signature', 'jeton signé', 'lien signé'],
  theme: 'securite', niveau: 'avancé', duree: '9 min', avant: ['hachage', 'session-cookie', 'reglages-secrets'],
  resume: 'Tu sauras confier une information à un visiteur et détecter s’il l’a modifiée.',
  html: String.raw`
<p>Un site envoie un lien de désinscription : <code>/desinscription?compte=42</code>. Que se passe-t-il si quelqu’un écrit 43 ? Il désinscrit un autre membre. Il faut pouvoir reconnaître un lien que le site a vraiment créé.</p>
<h2>Un tampon impossible à imiter</h2>
<p>Le serveur garde une <b>clé secrète</b>. Il mélange le message et la clé pour calculer une <b>signature</b>, puis envoie les deux :</p>
<pre>42.k7Qe9xVb…
│  └ signature
└ message</pre>
<p>Quand le lien revient, le serveur refait le calcul. Si quelqu’un a changé 42 en 43, la signature ne correspond plus : le lien est refusé. La méthode la plus courante s’appelle <b>HMAC</b>.</p>
<div class="analogie"><p>Autrefois, une lettre était fermée par un cachet de cire. Tout le monde pouvait voir le cachet, mais seul son propriétaire possédait le sceau.</p></div>
<h2>Signer n’est pas cacher</h2>
<p>Le message reste lisible. Une signature garantit l’<b>origine</b> et l’absence de modification, pas le secret.</p>
<h2>Une date de fin</h2>
<p>On ajoute souvent une date limite dans le message. Elle est signée aussi, donc impossible à repousser. Pour annuler d’un coup tous les liens déjà envoyés, on change la clé.</p>
<h2>Un lien qui ne sert qu’une fois</h2>
<p>Une signature ne sait pas si le lien a déjà servi. Pour un changement de mot de passe, le serveur garde donc aussi une empreinte du lien dans sa base, et l’efface après usage.</p>`,
  ateliers: [
    { id: 'falsifie', type: 'javascript', titre: 'Repérer un lien modifié', consigne: '<p>Ici, <code>signer</code> est une petite fonction <b>d’entraînement</b>, bien trop faible pour un vrai site. Complète <code>verifier</code> : elle recalcule la signature du message et la compare à celle reçue.</p>', indice: 'Le jeton est découpé en deux : <code>return signer(message) === signature;</code>', depart: '// Signature d’entraînement, à ne jamais utiliser en vrai\nconst CLE = "un-secret";\nfunction signer(message) {\n  let h = 7;\n  for (const c of CLE + message) { h = (h * 31 + c.charCodeAt(0)) % 1000003; }\n  return String(h);\n}\n\nfunction verifier(jeton) {\n  const [message, signature] = jeton.split(".");\n  return true;\n}\n\nconst lien = "42." + signer("42");\nconsole.log(verifier(lien));\nconsole.log(verifier(lien.replace("42.", "43.")));', solution: 'const CLE = "un-secret";\nfunction signer(message) {\n  let h = 7;\n  for (const c of CLE + message) { h = (h * 31 + c.charCodeAt(0)) % 1000003; }\n  return String(h);\n}\n\nfunction verifier(jeton) {\n  const [message, signature] = jeton.split(".");\n  return signer(message) === signature;\n}\n\nconst lien = "42." + signer("42");\nconsole.log(verifier(lien));\nconsole.log(verifier(lien.replace("42.", "43.")));', attendu: { tests: [{ expression: 'verifier("42." + signer("42"))', vaut: true, message: 'Un jeton intact devrait être accepté.' }, { expression: 'verifier("43." + signer("42"))', vaut: false, message: 'Un message modifié devrait être refusé.' }, { expression: 'verifier("42")', vaut: false, message: 'Un jeton sans signature devrait être refusé.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Écrire la clé dans le code.</b> Quiconque la connaît peut fabriquer de fausses signatures. Sa place est dans les réglages secrets.</li>
<li><b>Inventer sa propre méthode.</b> Utilise la fonction HMAC fournie par Node.js, et sa comparaison faite pour cela.</li></ul>`,
  questions: [
    { id: 'lire', q: 'Une signature empêche de lire le message.', vf: false, explication: 'Elle empêche seulement de le modifier sans être vu.' },
    { id: 'change', q: 'Un visiteur change un chiffre dans un lien signé. Que se passe-t-il ?', choix: ['Le lien marche pour un autre compte', 'La signature ne correspond plus, le lien est refusé', 'La clé change'], bonne: 1, explication: 'Il ne peut pas recalculer la signature sans la clé.' },
    { id: 'cle', q: 'Que se passe-t-il si tu changes la clé secrète ?', choix: ['Tous les anciens liens deviennent invalides', 'Rien', 'Les liens deviennent secrets'], bonne: 0, explication: 'Leurs signatures ont été faites avec l’ancienne clé.' }
  ],
  retenir: ['Une signature prouve l’origine et l’absence de modification.', 'Le message reste lisible.', 'La clé reste sur le serveur, et une date de fin se signe aussi.']
});
