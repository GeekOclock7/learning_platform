COURS.registre.notion({
  id: 'accessibilite', titre: 'Un site utilisable par tous', synonymes: ['accessibilité', 'a11y', 'lecteur d’écran', 'texte alternatif', 'aria-label', 'contraste'],
  theme: 'page-web', niveau: 'débutant', duree: '8 min', avant: ['page-html', 'css-adaptable'],
  resume: 'Tu sauras vérifier qu’une page marche au clavier, au doigt et avec un lecteur d’écran.',
  html: String.raw`
<p>Certaines personnes ne voient pas l’écran, n’utilisent pas de souris, ou lisent en plein soleil. Un site <b>accessible</b> marche aussi pour elles. Et ce qui les aide rend souvent la page meilleure pour tout le monde.</p>
<div class="analogie"><p>Une rampe à côté d’un escalier sert à un fauteuil roulant, mais aussi à une poussette et à une valise.</p></div>
<h2>Cinq vérifications simples</h2>
<ul><li><b>Le clavier</b> : avec la touche Tab, tu dois pouvoir atteindre chaque bouton et voir où tu es.</li><li><b>Les images</b> : l’attribut <code>alt</code> décrit l’image. Un <b>lecteur d’écran</b>, qui lit la page à voix haute, s’en sert.</li><li><b>Les icônes</b> : un bouton sans texte a besoin d’un nom, avec <code>aria-label</code>.</li><li><b>Les couleurs</b> : le texte se détache nettement du fond. Une information ne dépend jamais de la couleur seule.</li><li><b>Le doigt</b> : sur un téléphone, une zone à toucher mesure environ 44 pixels.</li></ul>
<h2>Utiliser la bonne balise</h2>
<pre>&lt;button aria-label="Fermer"&gt;×&lt;/button&gt;
&lt;img src="phare.jpg" alt="Un phare au bord de la mer"&gt;</pre>
<p>Un <code>&lt;button&gt;</code> marche déjà au clavier et s’annonce comme un bouton. Un <code>&lt;div&gt;</code> sur lequel on clique ne fait ni l’un ni l’autre.</p>
<p>Les titres comptent aussi : un lecteur d’écran permet de sauter de l’un à l’autre, comme dans un sommaire.</p>`,
  ateliers: [
    { id: 'reparer', type: 'page', titre: 'Réparer une page', consigne: '<p>Deux défauts à corriger : le faux bouton doit devenir une vraie balise <code>&lt;button&gt;</code>, et l’image a besoin d’une description.</p>', indice: 'Remplace <code>div</code> par <code>button</code>, au début et à la fin. Ajoute <code>alt="Un phare"</code> dans la balise <code>img</code>.', depart: '<img src="phare.jpg">\n<div id="valider">Valider</div>', solution: '<img src="phare.jpg" alt="Un phare au bord de la mer">\n<button id="valider">Valider</button>', attendu: { tests: [{ expression: 'document.querySelectorAll("button").length === 1 && document.querySelector("button").textContent.trim()', vaut: 'Valider', message: 'Il faut un vrai bouton, avec le texte « Valider ».' }, { expression: '(document.querySelector("img").getAttribute("alt") || "").trim().length > 2', vaut: true, message: 'L’image a besoin d’une description dans alt.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Décrire une image décorative.</b> Si elle n’apporte rien, écris <code>alt=""</code> : le lecteur d’écran la passe.</li>
<li><b>Écrire « cliquez ici ».</b> Lu seul, ce lien ne veut rien dire. Écris où il mène.</li></ul>`,
  questions: [
    { id: 'bouton', q: 'Quelle balise pour une action au clic ?', choix: ['<code>&lt;button&gt;</code>', '<code>&lt;div&gt;</code>', '<code>&lt;p&gt;</code>'], bonne: 0, explication: 'Elle marche au clavier sans rien ajouter.' },
    { id: 'couleur', q: 'Un formulaire signale une erreur seulement en rouge. Quel est le problème ?', choix: ['Le rouge est laid', 'Certaines personnes ne distinguent pas cette couleur', 'Aucun'], bonne: 1, explication: 'Ajoute un texte ou un symbole.' },
    { id: 'image', q: 'L’attribut <code>alt</code> aide les personnes qui ne voient pas l’image.', vf: true, explication: 'Il s’affiche aussi quand l’image ne se charge pas.' }
  ],
  retenir: ['Une page doit marcher au clavier et au doigt.', 'Décris les images et nomme les boutons sans texte.', 'La couleur ne suffit jamais à donner une information.']
});
