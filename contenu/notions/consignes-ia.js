COURS.registre.notion({
  id: 'consignes-ia', titre: 'Écrire des consignes pour une IA', synonymes: ['prompt', 'consigne', 'température', 'IA générative'],
  theme: 'services', niveau: 'intermédiaire', duree: '8 min', avant: ['ia-locale'],
  resume: 'Tu sauras écrire une consigne claire pour un modèle de langage, et régler le côté créatif de ses réponses.',
  html: String.raw`
<p>Un modèle de langage, comme ceux derrière les assistants de discussion, écrit la suite la plus probable d’un texte. Ce que tu lui donnes, la <b>consigne</b> (en anglais <i>prompt</i>), décide presque tout de la qualité de la réponse.</p>
<h2>Une bonne consigne</h2>
<ul><li><b>Le rôle et la tâche</b> : « Tu corriges les fautes d’un texte en français. »</li><li><b>Les limites</b> : « Ne change pas le sens. N’invente aucun fait. Pas de phrase d’introduction. »</li><li><b>Le format attendu</b> : « Renvoie uniquement le texte corrigé. »</li><li><b>Des exemples</b> : deux ou trois textes dans le ton voulu valent mieux qu’une longue description.</li></ul>
<h2>La température</h2>
<p>La <b>température</b> règle la part d’imprévu. Proche de 0, le modèle choisit presque toujours le mot le plus probable : réponses stables, bonnes pour corriger. Plus haut, il ose des choix moins attendus : utile pour un brouillon, risqué pour des faits.</p>
<h2>Toujours relire</h2>
<p>Un modèle peut écrire avec assurance une chose fausse. Sa proposition doit rester une <b>proposition</b> : un humain la lit, la corrige, et décide de l’utiliser. Et on ne lui confie pas de données privées si le modèle tourne chez quelqu’un d’autre.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Écrire une consigne vague.</b> « Améliore ce texte » laisse le modèle tout changer. Dis ce qu’il peut toucher, et ce qu’il ne doit pas toucher.</li>
<li><b>Publier sans relire.</b> Une erreur affirmée avec aplomb reste une erreur, et elle porte ton nom.</li></ul>`,
  questions: [
    { id: 'exemple', q: 'Qu’est-ce qui aide le plus un modèle à prendre le bon ton ?', choix: ['Quelques exemples dans ce ton', 'Une consigne en majuscules', 'Une température très haute'], bonne: 0, explication: 'Il imite ce qu’on lui montre.' },
    { id: 'temperature', q: 'Quelle température pour corriger des fautes ?', choix: ['Très haute', 'Basse, proche de 0', 'Peu importe'], bonne: 1, explication: 'On veut une sortie stable, sans initiative.' },
    { id: 'verifier', q: 'On peut publier directement ce qu’écrit le modèle.', vf: false, explication: 'Il peut se tromper avec assurance. Un humain relit et décide.' }
  ],
  retenir: ['Une consigne dit le rôle, la tâche, les limites et le format.', 'Température basse pour corriger, plus haute pour créer.', 'La réponse reste une proposition qu’un humain relit.']
});
