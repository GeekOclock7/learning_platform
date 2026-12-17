COURS.registre.notion({
  id: 'evenement', titre: 'Réagir à un clic', synonymes: ['événement', 'dom', 'addEventListener'],
  theme: 'page-web', niveau: 'intermédiaire', duree: '10 min', avant: ['page-html', 'fonction'],
  resume: 'Tu sauras faire réagir une page à ce que fait le visiteur.',
  html: String.raw`
<p>Un clic, une touche, un formulaire envoyé : le navigateur appelle cela des <b>événements</b>. JavaScript peut les écouter et réagir.</p>
<div class="analogie"><p>Tu dis à un ami : « Quand ça sonne, va ouvrir. » Il n’ouvre pas tout de suite : il attend la sonnette. La consigne est donnée maintenant, l’action se fait plus tard.</p></div>
<pre>&lt;p id="message"&gt;Bonjour&lt;/p&gt;
&lt;button id="bouton"&gt;Changer&lt;/button&gt;

&lt;script&gt;
const bouton = document.querySelector("#bouton");
const message = document.querySelector("#message");

bouton.addEventListener("click", () =&gt; {
  message.textContent = "Tu as cliqué !";
});
&lt;/script&gt;</pre>
<ul><li><code>&lt;script&gt;</code> contient le JavaScript de la page ;</li><li><code>id</code> donne un nom unique à un élément ;</li><li><code>document.querySelector("#bouton")</code> va chercher l’élément de ce nom ; le signe <code>#</code> désigne un id ;</li>
<li><code>addEventListener("click", …)</code> dit : « au clic, lance cette fonction » ;</li><li><code>textContent</code> est le texte de l’élément, qu’on peut lire ou changer.</li></ul>
<p>Le navigateur garde la page en mémoire sous forme d’un arbre d’éléments, appelé le <b>DOM</b>. Quand JavaScript change cet arbre, l’écran change aussitôt, sans recharger la page.</p>`,
  ateliers: [{ id: 'compteur', type: 'page', titre: 'Un compteur', consigne: '<p>À chaque clic, le nombre affiché doit augmenter de 1. Complète la fonction, puis clique sur ton bouton dans l’aperçu.</p>',
    indice: 'Deux lignes suffisent : <code>total = total + 1;</code> puis <code>affichage.textContent = total;</code>',
    depart: '<p id="nombre">0</p>\n<button id="plus">Ajouter 1</button>\n\n<script>\nlet total = 0;\nconst affichage = document.querySelector("#nombre");\n\ndocument.querySelector("#plus").addEventListener("click", () => {\n  // À compléter\n});\n</script>', solution: '<p id="nombre">0</p>\n<button id="plus">Ajouter 1</button>\n\n<script>\nlet total = 0;\nconst affichage = document.querySelector("#nombre");\n\ndocument.querySelector("#plus").addEventListener("click", () => {\n  total = total + 1;\n  affichage.textContent = total;\n});\n</script>',
    attendu: { tests: [{ expression: 'document.querySelector("#nombre").textContent.trim()', vaut: '0', message: 'Au départ, le nombre doit être 0.' }, { expression: '(() => { document.querySelector("#plus").click(); return document.querySelector("#nombre").textContent.trim(); })()', vaut: '1', message: 'Après un clic, le nombre devrait être 1.' }, { expression: '(() => { document.querySelector("#plus").click(); document.querySelector("#plus").click(); return document.querySelector("#nombre").textContent.trim(); })()', vaut: '3', message: 'Après trois clics, le nombre devrait être 3.' }] } }],
  pieges: String.raw`<ul><li><b>Lancer la fonction au lieu de la donner.</b> <code>addEventListener("click", agir)</code> confie la fonction. Avec <code>agir()</code>, elle s’exécute tout de suite.</li>
<li><b>Afficher le texte d’un inconnu avec <code>innerHTML</code>.</b> Ce texte pourrait contenir du code. Pour du simple texte, utilise <code>textContent</code>.</li></ul>`,
  questions: [
    { id: 'quand', q: 'Quand la fonction donnée à <code>addEventListener("click", …)</code> s’exécute-t-elle ?', choix: ['Tout de suite', 'À chaque clic', 'Au chargement de la page'], bonne: 1, explication: 'Elle attend l’événement, et recommence à chaque fois.' },
    { id: 'id', q: 'Que désigne <code>#menu</code> dans <code>querySelector("#menu")</code> ?', choix: ['L’élément dont l’id est <code>menu</code>', 'La classe <code>menu</code>', 'La balise <code>menu</code>'], bonne: 0, explication: 'Le signe <code>#</code> désigne un id, le point une classe.' },
    { id: 'texte', q: 'Comment changer le texte d’un élément ?', choix: ['<code>element.textContent = "…"</code>', '<code>element.click()</code>', '<code>element.id = "…"</code>'], bonne: 0, explication: 'L’écran est mis à jour aussitôt.' }
  ],
  retenir: ['Un événement est une action du visiteur.', '<code>addEventListener</code> confie une fonction à lancer plus tard.', 'Changer le DOM change l’écran, sans recharger la page.']
});
