COURS.registre.notion({
  id: 'gerer-erreurs', titre: 'Prévoir les erreurs', synonymes: ['try', 'catch', 'throw', 'exception', 'plan de secours'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '9 min', avant: ['fonction', 'objet'],
  resume: 'Tu sauras empêcher une erreur prévisible d’arrêter tout un programme.',
  html: String.raw`
<p>Un fichier manque, un service ne répond pas, un texte est illisible. Ces erreurs arriveront. Sans précaution, la première arrête le programme. JavaScript permet de dire : « essaie, et si ça casse, fais ceci ».</p>
<pre>try {
  const fiche = JSON.parse(texte);
  console.log(fiche.nom);
} catch (erreur) {
  console.log("Fiche illisible :", erreur.message);
}</pre>
<ul><li><code>try</code> : « essaie » ces lignes ;</li><li><code>catch</code> : « attrape » l’erreur et réagis. Si tout va bien, ce bloc est ignoré ;</li><li><code>erreur.message</code> dit ce qui s’est passé.</li></ul>
<div class="analogie"><p>Le trapéziste essaie une figure. S’il tombe, le filet le rattrape et le spectacle continue. Le filet n’empêche pas de tomber : il empêche que la chute arrête tout.</p></div>
<h2>Signaler soi-même une erreur</h2>
<pre>function diviser(a, b) {
  if (b === 0) throw new Error("Division par zéro");
  return a / b;
}</pre>
<p><code>throw</code> veut dire « lancer ». La fonction s’arrête, et l’erreur remonte jusqu’au premier <code>catch</code> rencontré. S’il n’y en a aucun, le programme s’arrête.</p>
<h2>Que faire dans le filet ?</h2>
<p>Trois réponses honnêtes : <b>réessayer</b> plus tard, utiliser un <b>plan de secours</b>, ou <b>prévenir</b> clairement. On écrit le détail dans le journal, et on montre au visiteur un message simple, sans information technique.</p>
<h2>« Rien » n’est pas « zéro »</h2>
<p>Si un calcul est impossible, renvoie <code>null</code>, pas <code>0</code>. Zéro est une réponse ; <code>null</code> dit « je ne sais pas ».</p>`,
  ateliers: [
    { id: 'lire', type: 'javascript', titre: 'Une fiche abîmée', consigne: '<p>Si le texte n’est pas du JSON valide, <code>lireNom</code> s’arrête sur une erreur. Fais-lui renvoyer <code>null</code> dans ce cas.</p>', indice: 'Entoure la ligne : <code>try { return JSON.parse(texte).nom; } catch (erreur) { return null; }</code>', depart: 'function lireNom(texte) {\n  return JSON.parse(texte).nom;\n}\n\nconsole.log(lireNom(\'{"nom":"Léa"}\'));\nconsole.log(lireNom("texte abîmé"));', solution: 'function lireNom(texte) {\n  try {\n    return JSON.parse(texte).nom;\n  } catch (erreur) {\n    console.log("Fiche illisible :", erreur.message);\n    return null;\n  }\n}\n\nconsole.log(lireNom(\'{"nom":"Léa"}\'));\nconsole.log(lireNom("texte abîmé"));', attendu: { tests: [{ expression: 'lireNom(\'{"nom":"Noé"}\')', vaut: 'Noé', message: 'Une fiche correcte doit toujours donner le nom.' }, { expression: 'lireNom("{abîmé")', vaut: null, message: 'Une fiche illisible devrait donner null.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Un <code>catch</code> vide.</b> L’erreur disparaît sans bruit, et personne ne saura jamais pourquoi rien ne marche. Écris au moins un message dans le journal.</li>
<li><b>Tout entourer d’un seul <code>try</code>.</b> Tu ne sais plus quelle ligne a échoué. Protège seulement ce qui peut vraiment casser.</li></ul>`,
  questions: [
    { id: 'sans', q: 'Que se passe-t-il si une erreur est lancée et que rien ne l’attrape ?', choix: ['Rien', 'Le programme s’arrête', 'Elle est corrigée toute seule'], bonne: 1, explication: 'D’où l’intérêt de prévoir les erreurs probables.' },
    { id: 'taire', q: 'Pourquoi éviter un <code>catch</code> vide ?', choix: ['Il est interdit', 'L’erreur disparaît sans laisser de trace', 'Il ralentit le programme'], bonne: 1, explication: 'Une panne silencieuse est la plus difficile à trouver.' },
    { id: 'message', q: 'Quel message montrer au visiteur ?', choix: ['Un message simple, sans détail technique', 'Tout le contenu de l’erreur', 'Aucun message'], bonne: 0, explication: 'Le détail va dans le journal. Il pourrait aider quelqu’un de malveillant.' }
  ],
  retenir: ['<code>try</code> essaie, <code>catch</code> rattrape, <code>throw</code> signale.', 'Une erreur attrapée doit laisser une trace.', '<code>null</code> veut dire « je ne sais pas », pas « zéro ».']
});
