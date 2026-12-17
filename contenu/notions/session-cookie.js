COURS.registre.notion({
  id: 'session-cookie', titre: 'Cookies et sessions', synonymes: ['cookie', 'session'],
  theme: 'securite', niveau: 'débutant', duree: '7 min', avant: ['authentification'],
  resume: 'Tu sauras comment un site se souvient de toi d’une page à l’autre.',
  html: String.raw`
<p><a href="#/notion/http">HTTP</a> n’a pas de mémoire : pour le serveur, chaque demande est nouvelle. Pourtant, tu ne retapes pas ton mot de passe à chaque clic. C’est grâce à la <b>session</b>.</p>
<ol><li>Tu te connectes. Le serveur vérifie ton mot de passe.</li><li>Il ouvre une session : une fiche à ton nom, gardée chez lui, avec un numéro impossible à deviner.</li><li>Il donne ce numéro à ton navigateur dans un <b>cookie</b>.</li><li>Ton navigateur renvoie le cookie à chaque demande. Le serveur retrouve ta fiche.</li></ol>
<div class="analogie"><p>Au vestiaire, on te donne un ticket avec un numéro. Le ticket ne contient pas ton manteau : il permet de le retrouver. Si quelqu’un te vole le ticket, il repart avec ton manteau.</p></div>
<h2>Un cookie, c’est quoi ?</h2>
<p>Un petit texte que le navigateur garde pour un site et lui renvoie automatiquement. Certains servent à rester connecté ou à garder un panier. D’autres servent à te suivre pour la publicité : ce sont eux que visent les bandeaux de consentement.</p>
<h2>Protéger le cookie</h2>
<table><tr><th>Réglage</th><th>Effet</th></tr><tr><td><code>HttpOnly</code></td><td>le JavaScript de la page ne peut pas le lire</td></tr><tr><td><code>Secure</code></td><td>il voyage seulement en HTTPS</td></tr><tr><td><code>SameSite</code></td><td>il limite son envoi quand la demande vient d’un autre site</td></tr></table>
<p>Se <b>déconnecter</b> détruit la session : l’ancien numéro ne mène plus à rien. C’est indispensable sur un ordinateur partagé.</p>`,
  ateliers: [{ id: 'retrouver', type: 'javascript', titre: 'Retrouver le visiteur', consigne: '<p><code>sessions</code> contient les fiches du serveur. Complète <code>quiEstCe</code> : elle reçoit le numéro du cookie et renvoie le nom, ou <code>"inconnu"</code> si ce numéro n’existe pas.</p>',
    indice: '<code>sessions[numero]</code> lit la fiche de ce numéro. Si elle n’existe pas, utilise la valeur de secours : <code>return sessions[numero] || "inconnu";</code>',
    depart: 'const sessions = { "k7f2": "Léa", "p9x4": "Noé" };\n\nfunction quiEstCe(numero) {\n  return "inconnu";\n}\n\nconsole.log(quiEstCe("p9x4"));\nconsole.log(quiEstCe("faux"));', solution: 'const sessions = { "k7f2": "Léa", "p9x4": "Noé" };\n\nfunction quiEstCe(numero) {\n  return sessions[numero] || "inconnu";\n}\n\nconsole.log(quiEstCe("p9x4"));\nconsole.log(quiEstCe("faux"));',
    attendu: { tests: [{ expression: 'quiEstCe("p9x4")', vaut: 'Noé', message: 'Le numéro p9x4 devrait mener à Noé.' }, { expression: 'quiEstCe("faux")', vaut: 'inconnu', message: 'Un numéro absent devrait donner "inconnu".' }] } }],
  pieges: String.raw`<ul><li><b>Écrire « role=admin » dans un cookie et le croire.</b> Le visiteur peut modifier ses cookies. Le rôle reste dans la fiche du serveur.</li>
<li><b>Fermer l’onglet n’est pas se déconnecter.</b> La session reste souvent ouverte.</li></ul>`,
  questions: [
    { id: 'contenu', q: 'Que contient en général le cookie de connexion ?', choix: ['Ton mot de passe', 'Un numéro impossible à deviner', 'Toutes tes données'], bonne: 1, explication: 'Il sert à retrouver ta fiche, qui reste sur le serveur.' },
    { id: 'vol', q: 'Que peut faire une personne qui vole ton cookie de session ?', choix: ['Rien', 'Se faire passer pour toi', 'Lire ton mot de passe'], bonne: 1, explication: 'Le serveur la prend pour toi, sans qu’elle connaisse ton mot de passe. D’où les réglages de protection.' },
    { id: 'deco', q: 'Pourquoi se déconnecter sur un ordinateur partagé ?', choix: ['Pour fermer la session', 'Pour libérer de la place', 'Pour aller plus vite'], bonne: 0, explication: 'Sinon, la personne suivante utilise ton compte.' }
  ],
  retenir: ['La session est une fiche gardée par le serveur.', 'Le cookie contient le numéro de cette fiche.', 'Un cookie de session se protège comme une clé.']
});
