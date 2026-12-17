COURS.registre.notion({
  id: 'hachage', titre: 'Le hachage', synonymes: ['hash', 'empreinte', 'bcrypt'],
  theme: 'securite', niveau: 'intermédiaire', duree: '8 min', avant: ['authentification'],
  resume: 'Tu sauras comment un site vérifie ton mot de passe sans le connaître.',
  html: String.raw`
<p>Un site sérieux ne garde jamais ton mot de passe. Si sa base était volée, tous les mots de passe le seraient aussi. Il garde une <b>empreinte</b>, obtenue par <b>hachage</b>.</p>
<p>Un hachage transforme un texte en une suite de caractères, avec trois propriétés :</p>
<ul><li>le même texte donne toujours la même empreinte ;</li><li>un texte à peine différent donne une empreinte totalement différente ;</li><li>on ne peut pas revenir de l’empreinte au texte.</li></ul>
<div class="analogie"><p>Passe une orange au mixeur : tu obtiens du jus. La même orange donne toujours le même jus, mais personne ne peut refabriquer l’orange.</p></div>
<h2>Vérifier sans connaître</h2>
<ol><li>À l’inscription, le site calcule l’empreinte du mot de passe et garde seulement elle.</li><li>À la connexion, il calcule l’empreinte de ce que tu viens de taper.</li><li>Si les deux correspondent, le mot de passe est bon.</li></ol>
<h2>Ralentir les voleurs</h2>
<p>Un voleur peut calculer l’empreinte de millions de mots de passe courants et comparer. Pour l’en empêcher, les sites utilisent des méthodes volontairement <b>lentes</b>, comme <b>bcrypt</b> ou <b>Argon2</b>. Elles ajoutent aussi un <b>sel</b>, un morceau de texte au hasard, différent pour chaque compte : deux personnes avec le même mot de passe ont alors des empreintes différentes.</p>
<h2>Un autre usage</h2>
<p>L’empreinte d’un fichier change au moindre changement de son contenu. Elle sert à vérifier qu’un téléchargement n’est pas abîmé, ou à reconnaître une version.</p>
<h2>Comparer sans donner d’indice</h2>
<p>Une comparaison ordinaire s’arrête à la première différence. En mesurant le temps de réponse, un attaquant pourrait deviner qu’il se rapproche. On utilise donc une comparaison <b>en temps constant</b>, qui dure pareil dans tous les cas. bcrypt et <b>scrypt</b>, une autre méthode lente fournie avec Node.js, ont des outils prévus pour cela.</p>`,
  ateliers: [{ id: 'comparer', type: 'javascript', titre: 'Comparer des empreintes', consigne: '<p><code>empreinte</code> est ici un petit hachage <b>pour s’entraîner</b>, beaucoup trop faible pour un vrai site. Corrige <code>connexion</code> : elle doit comparer l’empreinte de ce qui est tapé avec l’empreinte gardée.</p>',
    indice: 'Ne compare pas <code>tape</code> directement : compare <code>empreinte(tape)</code> avec <code>gardee</code>.',
    depart: '// Hachage d\'entraînement, à ne jamais utiliser en vrai\nfunction empreinte(texte) {\n  let h = 7;\n  for (const c of texte) { h = (h * 31 + c.charCodeAt(0)) % 1000003; }\n  return h;\n}\n\nconst gardee = empreinte("soleil42");\nconst connexion = (tape) => tape === gardee;\n\nconsole.log(gardee);\nconsole.log(connexion("soleil42"), connexion("soleil43"));', solution: 'function empreinte(texte) {\n  let h = 7;\n  for (const c of texte) { h = (h * 31 + c.charCodeAt(0)) % 1000003; }\n  return h;\n}\n\nconst gardee = empreinte("soleil42");\nconst connexion = (tape) => empreinte(tape) === gardee;\n\nconsole.log(gardee);\nconsole.log(connexion("soleil42"), connexion("soleil43"));',
    attendu: { tests: [{ expression: 'connexion("soleil42")', vaut: true, message: 'Le bon mot de passe devrait être accepté.' }, { expression: 'connexion("soleil43")', vaut: false, message: 'Un mauvais mot de passe devrait être refusé.' }] }, bravo: 'Le site n’a gardé qu’un nombre, jamais le mot de passe.' }],
  pieges: String.raw`<ul><li><b>Hacher n’est pas chiffrer.</b> Un texte chiffré peut être déchiffré avec la bonne clé. Une empreinte, jamais.</li>
<li><b>Un site qui te renvoie ton mot de passe par e-mail</b> ne le protège pas correctement : il devrait être incapable de le retrouver.</li></ul>`,
  questions: [
    { id: 'retour', q: 'Peut-on retrouver un mot de passe à partir de son empreinte par un calcul inverse ?', choix: ['Oui, facilement', 'Non, on peut seulement essayer des mots de passe et comparer', 'Oui, si on est administrateur'], bonne: 1, explication: 'C’est pour cela qu’un mot de passe long et rare résiste bien mieux.' },
    { id: 'lent', q: 'Pourquoi choisir un hachage lent pour les mots de passe ?', choix: ['Pour économiser l’électricité', 'Pour gêner ceux qui en essaient des millions', 'Parce qu’il est plus court'], bonne: 1, explication: 'Une fraction de seconde ne gêne pas une personne, mais beaucoup un voleur.' },
    { id: 'sel', q: 'Grâce au sel, deux comptes avec le même mot de passe ont des empreintes différentes.', vf: true, explication: 'Le sel est un morceau au hasard, propre à chaque compte.' }
  ],
  retenir: ['Un site garde l’empreinte, jamais le mot de passe.', 'Une empreinte ne se déchiffre pas.', 'Pour les mots de passe : un hachage lent, avec un sel.']
});
