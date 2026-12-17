COURS.registre.notion({
  id: 'typescript', titre: 'TypeScript : annoncer la forme des données', synonymes: ['typescript', 'typage', 'type', 'annotation'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '9 min', avant: ['fonction', 'objet', 'tester'],
  resume: 'Tu sauras lire des types et comprendre quelles erreurs ils évitent.',
  html: String.raw`
<p>JavaScript te laisse additionner un texte et un nombre, ou oublier un champ. L’erreur apparaît plus tard, parfois chez un visiteur. <b>TypeScript</b> est du JavaScript auquel on ajoute des <b>types</b> : on annonce à l’avance la forme des données.</p>
<pre>type Livre = { titre: string; pages: number | null };

function resumer(livre: Livre): string {
  return livre.titre + ", " + (livre.pages ?? "?") + " pages";
}</pre>
<ul><li><code>titre: string</code> : le titre est un texte ;</li><li><code>number | null</code> : un nombre <b>ou</b> rien ;</li><li><code>: string</code> après les parenthèses : la fonction renvoie un texte ;</li><li><code>livre.pages ?? "?"</code> : le nombre de pages, ou « ? » s’il n’y en a pas.</li></ul>
<div class="analogie"><p>Une prise électrique a une forme précise. On ne peut pas y brancher n’importe quoi, et on le voit avant d’allumer.</p></div>
<h2>Quand les erreurs apparaissent-elles ?</h2>
<p>Un <b>vérificateur</b> lit le code avant de le lancer. Si tu écris <code>resumer({ titre: 12 })</code>, il souligne l’erreur dans ton éditeur. Le code est ensuite transformé en JavaScript ordinaire, car le navigateur ne comprend pas TypeScript.</p>
<h2>Limiter les valeurs possibles</h2>
<pre>type Etat = "brouillon" | "publie";</pre>
<p>Une variable de type <code>Etat</code> ne peut valoir que l’un de ces deux textes. Une faute de frappe comme <code>"publiee"</code> est refusée aussitôt.</p>`,
  ateliers: [
    { id: 'verifier', type: 'javascript', titre: 'Joue le vérificateur', consigne: '<p>Cet atelier est en JavaScript : la page ne contient pas TypeScript. Écris à la main ce que dit le type <code>{ titre: string; pages: number | null }</code>. <code>estUnLivre</code> doit répondre vrai seulement si l’objet a cette forme.</p>', indice: '<code>typeof x.titre === "string"</code>, et <code>pages</code> est un nombre ou <code>null</code> : <code>(typeof x.pages === "number" || x.pages === null)</code>', depart: 'function estUnLivre(x) {\n  return true;\n}\n\nconsole.log(estUnLivre({ titre: "Le Phare", pages: 120 }));\nconsole.log(estUnLivre({ titre: 12, pages: 120 }));', solution: 'function estUnLivre(x) {\n  return typeof x.titre === "string" && (typeof x.pages === "number" || x.pages === null);\n}\n\nconsole.log(estUnLivre({ titre: "Le Phare", pages: 120 }));\nconsole.log(estUnLivre({ titre: 12, pages: 120 }));', attendu: { tests: [{ expression: 'estUnLivre({ titre: "Le Phare", pages: null })', vaut: true, message: 'Un livre sans nombre de pages connu est accepté.' }, { expression: 'estUnLivre({ titre: 12, pages: 120 })', vaut: false, message: 'Le titre doit être un texte.' }, { expression: 'estUnLivre({ titre: "Le Phare", pages: "120" })', vaut: false, message: '"120" entre guillemets est un texte, pas un nombre.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Se croire protégé des visiteurs.</b> Les types disparaissent une fois le programme lancé. Ce qui arrive d’un formulaire doit quand même être vérifié.</li>
<li><b>Écrire <code>any</code> partout.</b> Ce mot veut dire « n’importe quoi » : il coupe la vérification.</li></ul>`,
  questions: [
    { id: 'navigateur', q: 'Le navigateur exécute directement TypeScript.', vf: false, explication: 'Il est d’abord transformé en JavaScript.' },
    { id: 'ou', q: 'Que veut dire <code>number | null</code> ?', choix: ['Un nombre très petit', 'Un nombre ou rien', 'Deux nombres'], bonne: 1, explication: 'La barre se lit « ou ».' },
    { id: 'dehors', q: 'Un visiteur envoie un texte à la place d’un nombre. Les types suffisent-ils ?', choix: ['Non, il faut vérifier pendant l’exécution', 'Oui, toujours', 'Oui, si le code est court'], bonne: 0, explication: 'Ils aident le développeur, pas le serveur en marche.' }
  ],
  retenir: ['Un type annonce la forme d’une donnée.', 'Les erreurs se voient avant de lancer le programme.', 'Les types ne vérifient pas ce qu’envoie un visiteur.']
});
