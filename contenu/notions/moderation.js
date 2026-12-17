COURS.registre.notion({
  id: 'moderation', titre: 'Modérer une communauté', synonymes: ['modération', 'signalement', 'spam', 'suspension'],
  theme: 'communaute', niveau: 'intermédiaire', duree: '7 min', avant: ['authentification', 'validation'],
  resume: 'Tu sauras organiser la réponse aux abus sans punir trop vite.',
  html: String.raw`
<p>Dès que des visiteurs peuvent écrire, quelqu’un finira par abuser : publicité, insultes, faux comptes. <b>Modérer</b>, c’est garder l’endroit agréable sans empêcher les autres de parler.</p>
<h2>Cinq étapes</h2>
<ol><li><b>Prévenir</b> : des règles écrites, une adresse confirmée, un rythme limité ;</li><li><b>signaler</b> : un bouton simple, avec un motif ;</li><li><b>repérer</b> : le programme relève des indices, comme un même texte publié par plusieurs comptes ;</li><li><b>décider</b> : une personne regarde, puis agit ;</li><li><b>noter</b> : un journal garde la décision et sa raison.</li></ol>
<div class="analogie"><p>Dans une salle de spectacle, un agent remarque un comportement étrange et prévient le responsable. Il n’expulse pas quelqu’un sur une simple impression.</p></div>
<h2>Un indice n’est pas une preuve</h2>
<p>Dix inscriptions le même soir peuvent être une attaque. Ou une classe entière qui découvre le site. Le programme trie, l’humain décide.</p>
<h2>Des réponses graduées</h2>
<p>Masquer un message, limiter un compte, le suspendre, le supprimer : choisis la réponse la plus légère qui règle le problème. Une suspension ferme aussi les connexions ouvertes, sinon la personne continue comme avant.</p>
<h2>Expliquer</h2>
<p>Dis à la personne ce qui a été retiré et pourquoi, et comment contester. Se tromper arrive : une suspension s’annule, une suppression non.</p>`,
  ateliers: [
    { id: 'trier', type: 'javascript', titre: 'Les signalements à voir d’abord', consigne: '<p>Complète <code>aExaminer</code> : renvoie les <b>titres</b> des messages signalés <b>au moins 2 fois</b>. Le programme trie, il ne supprime rien.</p>', indice: '<code>return messages.filter(m =&gt; m.signalements &gt;= 2).map(m =&gt; m.titre);</code>', depart: 'const messages = [\n  { titre: "Mon avis", signalements: 0 },\n  { titre: "Gagnez tout", signalements: 4 },\n  { titre: "Question", signalements: 1 }\n];\n\nfunction aExaminer(messages) {\n  return [];\n}\n\nconsole.log(aExaminer(messages));', solution: 'const messages = [\n  { titre: "Mon avis", signalements: 0 },\n  { titre: "Gagnez tout", signalements: 4 },\n  { titre: "Question", signalements: 1 }\n];\n\nfunction aExaminer(messages) {\n  return messages.filter(m => m.signalements >= 2).map(m => m.titre);\n}\n\nconsole.log(aExaminer(messages));', attendu: { tests: [{ expression: 'aExaminer(messages).join()', vaut: 'Gagnez tout', message: 'Seul « Gagnez tout » a au moins 2 signalements.' }, { expression: 'aExaminer([{ titre: "x", signalements: 2 }]).length', vaut: 1, message: 'Deux signalements suffisent.' }, { expression: 'messages.length', vaut: 3, message: 'Aucun message ne doit être supprimé.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Laisser une machine punir seule.</b> Elle se trompera sur des innocents, et personne ne le verra.</li>
<li><b>Supprimer sans garder de trace.</b> Tu ne pourras ni expliquer ni corriger ta décision.</li></ul>`,
  questions: [
    { id: 'indice', q: 'Un compte ressemble à un faux compte. Que faire ?', choix: ['Le faire examiner par une personne', 'Le supprimer aussitôt', 'L’ignorer toujours'], bonne: 0, explication: 'C’est un indice, pas une preuve.' },
    { id: 'journal', q: 'À quoi sert le journal de modération ?', choix: ['À faire de la publicité', 'À retrouver qui a décidé quoi, et pourquoi', 'À compter les visites'], bonne: 1, explication: 'Il permet d’expliquer et de corriger.' },
    { id: 'sessions', q: 'Suspendre un compte doit fermer ses connexions ouvertes.', vf: true, explication: 'Sinon, la suspension n’a aucun effet immédiat.' }
  ],
  retenir: ['Prévenir, signaler, repérer, décider, noter.', 'Un programme donne des indices, une personne décide.', 'Choisis la réponse la plus légère qui suffit.']
});
