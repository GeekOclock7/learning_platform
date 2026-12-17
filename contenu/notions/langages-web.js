COURS.registre.notion({
  id: 'langages-web', titre: 'HTML, CSS et JavaScript', synonymes: ['html', 'css', 'javascript', 'front', 'back'],
  theme: 'web', niveau: 'débutant', duree: '9 min', avant: ['client-serveur'],
  resume: 'Tu sauras reconnaître les trois langages qui composent une page web et dire à quoi sert chacun.',
  html: String.raw`
<p>Une page web est faite de texte que ton navigateur sait interpréter. Trois langages se partagent le travail :</p>
<table><tr><th>Langage</th><th>Rôle</th></tr><tr><td><b>HTML</b></td><td>le contenu : titres, textes, images, boutons</td></tr>
<tr><td><b>CSS</b></td><td>l’apparence : couleurs, tailles, position</td></tr><tr><td><b>JavaScript</b></td><td>le comportement : réagir à un clic, calculer, mettre à jour la page</td></tr></table>
<div class="analogie"><p>Pour une maison, HTML serait les murs et les pièces, CSS la peinture et la décoration, JavaScript l’électricité : appuyer sur l’interrupteur allume la lampe.</p></div>
<h2>À quoi ils ressemblent</h2>
<p><b>HTML</b> entoure le texte de <b>balises</b>, des étiquettes entre <code>&lt;</code> et <code>&gt;</code>. Celle qui commence par <code>&lt;/</code> marque la fin :</p>
<pre>&lt;h1&gt;Mes recettes&lt;/h1&gt;
&lt;button&gt;Ajouter&lt;/button&gt;</pre>
<p><code>h1</code> est un grand titre et <code>button</code> un bouton.</p>
<p><b>CSS</b> dit à quoi ces éléments ressemblent. Ici, « les grands titres sont bleus » :</p>
<pre>h1 { color: blue; }</pre>
<p><b>JavaScript</b> donne des ordres. Ici, « affiche ce message » :</p>
<pre>alert("Recette ajoutée");</pre>
<h2>Côté navigateur, côté serveur</h2>
<p>Ces fichiers sont envoyés à ton navigateur, qui les exécute <b>chez toi</b>. On appelle cette partie le <b>front</b>. La partie qui reste sur le serveur s’appelle le <b>back</b>. Elle peut être écrite en JavaScript aussi, ou dans un autre langage.</p>`,
  ateliers: [{
    id: 'message', type: 'javascript', titre: 'Ta première ligne de JavaScript',
    consigne: '<p><code>console.log(…)</code> affiche un texte dans la zone de résultat. Modifie le code pour afficher <code>Bonjour le monde</code>.</p>',
    indice: 'Change seulement ce qui se trouve entre les guillemets, et garde les guillemets.',
    depart: 'console.log("Texte à changer");', solution: 'console.log("Bonjour le monde");', attendu: { sortie: 'Bonjour le monde' }, bravo: 'Ce code a vraiment été exécuté par ton navigateur.'
  }],
  pieges: String.raw`<ul><li><b>Ne mets jamais de secret dans le front.</b> Tout ce qui est envoyé au navigateur peut être lu par le visiteur, même si ce n’est pas affiché.</li>
<li><b>Java et JavaScript sont deux langages différents</b>, malgré leur nom.</li></ul>`,
  questions: [
    { id: 'couleur', q: 'Quel langage change la couleur d’un bouton ?', choix: ['HTML', 'CSS', 'Aucun des trois'], bonne: 1, explication: 'CSS s’occupe de l’apparence. HTML dit seulement qu’il y a un bouton.' },
    { id: 'clic', q: 'Quel langage permet de calculer un total quand on clique ?', choix: ['CSS', 'HTML', 'JavaScript'], bonne: 2, explication: 'JavaScript gère le comportement : réagir, calculer, modifier la page.' },
    { id: 'secret', q: 'Un mot de passe écrit dans le JavaScript d’une page est bien caché.', vf: false, explication: 'Le fichier est envoyé à chaque visiteur, qui peut l’ouvrir et le lire. Un secret reste côté serveur.' }
  ],
  retenir: ['HTML : le contenu ; CSS : l’apparence ; JavaScript : le comportement.', 'Le front tourne dans le navigateur, le back sur le serveur.', 'Ce qui est envoyé au navigateur est lisible par tous.']
});
