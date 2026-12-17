COURS.registre.notion({
  id: 'ia-locale', titre: 'Une IA sur son propre ordinateur', synonymes: ['intelligence artificielle', 'llm', 'modèle de langage', 'ollama', 'streaming'],
  theme: 'services', niveau: 'avancé', duree: '9 min', avant: ['api', 'materiel', 'file-attente'],
  resume: 'Tu sauras ce que fait un modèle de langage, et ce que change le fait de le garder chez soi.',
  html: String.raw`
<p>Un <b>modèle de langage</b>, ou <b>LLM</b>, est un programme entraîné sur énormément de textes. Il prolonge ce qu’on lui donne, morceau par morceau, avec la suite la plus plausible. C’est ce qui lui permet de reformuler, de résumer ou de corriger.</p>
<div class="analogie"><p>Ton téléphone propose le mot suivant pendant que tu écris. Un modèle de langage fait un peu la même chose, mais avec une immense expérience de lecture.</p></div>
<h2>En ligne ou chez soi</h2>
<table><tr><th></th><th>Service en ligne</th><th>Sur ton ordinateur</th></tr><tr><td>Tes textes</td><td>partent chez une entreprise</td><td>restent chez toi</td></tr><tr><td>Le prix</td><td>souvent à l’usage</td><td>le matériel et l’électricité</td></tr><tr><td>La qualité</td><td>souvent meilleure</td><td>dépend de ta carte graphique</td></tr></table>
<p>Un logiciel comme <b>Ollama</b> fait tourner un modèle chez toi, et lui donne une petite API, joignable seulement depuis ta machine.</p>
<h2>Trois mots à connaître</h2>
<ul><li>Un <b>token</b> est un morceau de mot. C’est l’unité que lit et écrit le modèle ;</li><li>la <b>fenêtre de contexte</b> est la quantité de texte qu’il peut prendre en compte d’un coup ;</li><li>la <b>température</b> règle la variété : basse, il reste sage ; haute, il surprend davantage.</li></ul>
<h2>Une réponse mot à mot</h2>
<p>Une longue réponse prend du temps. Avec le <b>streaming</b>, elle est envoyée au fur et à mesure. On voit que ça avance, et la connexion n’est pas coupée faute d’activité.</p>
<h2>Il peut se tromper avec assurance</h2>
<p>Le modèle cherche une suite plausible, pas une vérité. Il peut inventer un chiffre ou une source. Relis toujours, et vérifie ce qui compte.</p>`,
  ateliers: [
    { id: 'assembler', type: 'javascript', titre: 'Assembler un flux', consigne: '<p>La réponse arrive en morceaux. Complète <code>afficherFlux</code> : à chaque morceau, ajoute-le au texte, puis garde l’état de l’écran dans <code>ecrans</code>.</p>', indice: '<code>texte = texte + morceau;</code> puis <code>ecrans.push(texte);</code>', depart: 'function afficherFlux(morceaux) {\n  let texte = "";\n  const ecrans = [];\n  for (const morceau of morceaux) {\n    // À compléter\n  }\n  return ecrans;\n}\n\nconsole.log(afficherFlux(["Bon", "jour ", "Léa"]));', solution: 'function afficherFlux(morceaux) {\n  let texte = "";\n  const ecrans = [];\n  for (const morceau of morceaux) {\n    texte = texte + morceau;\n    ecrans.push(texte);\n  }\n  return ecrans;\n}\n\nconsole.log(afficherFlux(["Bon", "jour ", "Léa"]));', attendu: { tests: [{ expression: 'afficherFlux(["Bon", "jour ", "Léa"]).join("|")', vaut: 'Bon|Bonjour |Bonjour Léa', message: 'L’écran devrait afficher « Bon », puis « Bonjour », puis « Bonjour Léa ».' }, { expression: 'afficherFlux([]).length', vaut: 0, message: 'Sans morceau, rien ne s’affiche.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Publier sans relire.</b> Une erreur bien écrite reste une erreur.</li>
<li><b>Coller des données privées dans un service en ligne.</b> Tu ne contrôles plus où elles vont. Lis ses conditions.</li></ul>`,
  questions: [
    { id: 'jeton', q: 'Qu’est-ce qu’un token pour un modèle de langage ?', choix: ['Un mot de passe', 'Un morceau de mot', 'Une image'], bonne: 1, explication: 'Ne le confonds pas avec le jeton d’accès, qui porte le même nom en anglais.' },
    { id: 'verite', q: 'Une réponse bien écrite est forcément vraie.', vf: false, explication: 'Le modèle produit une suite plausible. Il faut vérifier.' },
    { id: 'flux', q: 'Quel est l’intérêt du streaming ?', choix: ['Voir la réponse arriver au fur et à mesure', 'La rendre plus juste', 'Économiser la mémoire'], bonne: 0, explication: 'Le contenu est le même, l’attente est plus agréable.' }
  ],
  retenir: ['Un modèle de langage prolonge un texte de façon plausible.', 'Chez soi, les textes restent chez soi.', 'On relit et on vérifie toujours.']
});
