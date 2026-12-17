COURS.registre.notion({
  id: 'validation', titre: 'Vérifier ce qu’envoie un visiteur', synonymes: ['validation', 'liste blanche', 'saisie', 'formulaire'],
  theme: 'securite', niveau: 'intermédiaire', duree: '8 min', avant: ['injection', 'expression-reguliere'],
  resume: 'Tu sauras décider ce qu’un serveur accepte, et refuser clairement le reste.',
  html: String.raw`
<p>Un formulaire demande un âge. Le serveur peut recevoir « 34 », « trente », un texte de mille pages, ou rien du tout. Tout ce qui vient de l’extérieur doit être <b>vérifié</b> avant d’être utilisé.</p>
<div class="analogie"><p>À l’aéroport, chaque sac passe au contrôle, même celui d’un voyageur souriant. On ne juge pas la personne, on vérifie le sac.</p></div>
<h2>Deux endroits, un seul qui compte</h2>
<p>Dans le navigateur, une vérification aide le visiteur : il voit son erreur tout de suite. Mais on peut la contourner, en envoyant la demande sans passer par la page. Seule la vérification sur le <b>serveur</b> protège.</p>
<h2>Dire ce qui est permis</h2>
<p>Une <b>liste blanche</b> énumère ce qu’on accepte. Tout le reste est refusé. C’est plus sûr que de lister les dangers : tu en oublierais toujours un.</p>
<pre>const COULEURS = ["rouge", "vert", "bleu"];
if (!COULEURS.includes(choix)) return "Couleur inconnue";</pre>
<h2>Quatre questions à poser</h2>
<ul><li>Est-ce le bon <b>type</b> : un nombre, un texte, une date ?</li><li>La <b>taille</b> est-elle raisonnable ?</li><li>La <b>valeur</b> est-elle possible : un âge négatif, un 31 février ?</li><li>Cette personne a-t-elle le <b>droit</b> d’agir sur cet élément ?</li></ul>
<h2>Les liens aussi</h2>
<p>Un lien peut commencer par <code>javascript:</code> et lancer du code au clic. On accepte donc seulement <code>https:</code> et <code>http:</code>.</p>`,
  ateliers: [
    { id: 'pseudo', type: 'javascript', titre: 'Accepter un pseudo', consigne: '<p>Un pseudo a de <b>3 à 20</b> signes : seulement des lettres sans accent, des chiffres et le signe <code>_</code>. Complète le motif.</p>', indice: '<code>/^[A-Za-z0-9_]{3,20}$/</code> : <code>^</code> et <code>$</code> obligent à vérifier le texte entier.', depart: 'const pseudoValide = (s) => /[a-z]/.test(s);\n\nconsole.log(pseudoValide("lea_42"));\nconsole.log(pseudoValide("<b>lea</b>"));', solution: 'const pseudoValide = (s) => /^[A-Za-z0-9_]{3,20}$/.test(s);\n\nconsole.log(pseudoValide("lea_42"));\nconsole.log(pseudoValide("<b>lea</b>"));', attendu: { tests: [{ expression: 'pseudoValide("lea_42")', vaut: true, message: '« lea_42 » devrait être accepté.' }, { expression: 'pseudoValide("<b>lea</b>")', vaut: false, message: 'Les signes < et > doivent être refusés.' }, { expression: 'pseudoValide("ab")', vaut: false, message: 'Deux signes, c’est trop court.' }, { expression: 'pseudoValide("a".repeat(21))', vaut: false, message: 'Au-delà de 20 signes, il faut refuser.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Corriger en silence.</b> Si tu coupes un texte trop long sans le dire, le visiteur perd son travail. Explique ce qui est refusé.</li>
<li><b>Vérifier, puis utiliser la valeur d’origine.</b> Garde et utilise la valeur vérifiée, pas celle reçue.</li></ul>`,
  questions: [
    { id: 'navigateur', q: 'Une vérification dans le navigateur suffit à protéger le serveur.', vf: false, explication: 'On peut envoyer une demande sans utiliser la page.' },
    { id: 'liste', q: 'Quelle est la méthode la plus sûre ?', choix: ['Interdire les valeurs dangereuses connues', 'Accepter seulement les valeurs prévues', 'Tout accepter puis surveiller'], bonne: 1, explication: 'C’est une liste blanche.' },
    { id: 'nettoyer', q: 'Un lien proposé par un visiteur commence par <code>javascript:</code>. Que faire ?', choix: ['Le refuser', 'L’afficher en rouge', 'Le raccourcir'], bonne: 0, explication: 'Il lancerait du code au clic.' }
  ],
  retenir: ['Tout ce qui vient de l’extérieur est vérifié sur le serveur.', 'On liste ce qui est permis, pas ce qui est interdit.', 'Type, taille, valeur, droit.']
});
