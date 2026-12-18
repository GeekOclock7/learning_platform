COURS.registre.notion({
  id: 'formulaires', titre: 'Les formulaires HTML', synonymes: ['formulaire', 'form', 'input', 'label', 'champ', 'bouton envoyer'],
  theme: 'page-web', niveau: 'débutant', duree: '9 min', avant: ['page-html', 'http'],
  resume: 'Tu sauras construire un formulaire clair, et savoir ce qui part vers le serveur quand on clique sur « Envoyer ».',
  html: String.raw`
<p>Un <b>formulaire</b> rassemble des champs à remplir et un bouton pour les envoyer : connexion, recherche, commentaire.</p>
<pre>&lt;form action="/inscription" method="post"&gt;
  &lt;label for="pseudo"&gt;Pseudo&lt;/label&gt;
  &lt;input id="pseudo" name="pseudo" required&gt;

  &lt;label for="mail"&gt;E-mail&lt;/label&gt;
  &lt;input id="mail" name="mail" type="email"&gt;

  &lt;button&gt;S’inscrire&lt;/button&gt;
&lt;/form&gt;</pre>
<h2>Les pièces</h2>
<ul><li><code>&lt;form&gt;</code> : <code>action</code> dit où envoyer, <code>method</code> comment.</li><li><code>&lt;input&gt;</code> : un champ. Son <code>name</code> est le nom sous lequel la valeur part.</li><li><code>&lt;label&gt;</code> : le texte du champ. Son <code>for</code> reprend l’<code>id</code> du champ : un clic sur le texte place le curseur dedans, et un lecteur d’écran sait quoi annoncer.</li><li><code>&lt;button&gt;</code> : dans un formulaire, il l’envoie.</li></ul>
<h2>Les types de champ</h2>
<table><tr><th>type</th><th>Pour</th></tr><tr><td><code>text</code></td><td>du texte, par défaut</td></tr><tr><td><code>email</code></td><td>une adresse ; le téléphone affiche un clavier avec @</td></tr><tr><td><code>password</code></td><td>un mot de passe, masqué</td></tr><tr><td><code>number</code></td><td>un nombre</td></tr><tr><td><code>checkbox</code></td><td>une case à cocher</td></tr></table>
<p>D’autres éléments existent : <code>&lt;textarea&gt;</code> pour un long texte, <code>&lt;select&gt;</code> pour une liste de choix.</p>
<h2>GET ou POST ?</h2>
<p>Avec <code>get</code>, les valeurs vont dans l’adresse : <code>/recherche?q=zelda</code>. C’est parfait pour une recherche, qu’on peut partager. Avec <code>post</code>, elles partent dans le corps de la demande, hors de l’adresse : c’est le choix pour un mot de passe ou tout ce qui modifie des données. Ce n’est pas un secret pour autant : c’est HTTPS qui chiffre le trajet.</p>
<h2>Vérifier deux fois</h2>
<p><code>required</code> ou <code>type="email"</code> font vérifier le navigateur avant l’envoi : c’est confortable. Mais n’importe qui peut envoyer une demande sans passer par la page. Le serveur doit donc <b>toujours</b> revérifier.</p>`,
  ateliers: [
    { id: 'contact', type: 'page', titre: 'Un formulaire de contact', consigne: '<p>Complète le formulaire : un champ <code>email</code> obligatoire avec son <code>label</code>, puis un bouton d’envoi. Le formulaire doit partir en <code>post</code>.</p>', indice: '<code>&lt;form method="post"&gt;</code>, puis <code>&lt;label for="mail"&gt;E-mail&lt;/label&gt;&lt;input id="mail" name="mail" type="email" required&gt;</code> et <code>&lt;button&gt;Envoyer&lt;/button&gt;</code>.', depart: '<h1>Nous écrire</h1>\n<form action="/contact">\n  \n</form>\n', solution: '<h1>Nous écrire</h1>\n<form action="/contact" method="post">\n  <label for="mail">E-mail</label>\n  <input id="mail" name="mail" type="email" required>\n  <button>Envoyer</button>\n</form>\n', attendu: { tests: [{ expression: '(document.querySelector("form")?.getAttribute("method") || "").toLowerCase()', vaut: 'post', message: 'Le formulaire doit avoir <code>method="post"</code>.' }, { expression: '!!document.querySelector("form input[type=email][name][required]")', vaut: true, message: 'Il faut un champ <code>type="email"</code>, avec un <code>name</code> et <code>required</code>.' }, { expression: '(() => { const i = document.querySelector("input[type=email]"); return !!(i && i.id && document.querySelector("label[for=\\"" + i.id + "\\"]")); })()', vaut: true, message: 'Le champ a besoin d’un <code>id</code> et d’un <code>label</code> dont le <code>for</code> reprend cet <code>id</code>.' }, { expression: '!!document.querySelector("form button, form input[type=submit]")', vaut: true, message: 'Il manque le bouton d’envoi.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Oublier le <code>name</code>.</b> Un champ sans <code>name</code> n’est pas envoyé.</li>
<li><b>Se fier aux vérifications du navigateur.</b> Elles se contournent en une seconde. Le serveur revérifie tout.</li></ul>`,
  questions: [
    { id: 'label', q: 'À quoi sert l’attribut <code>for</code> d’un <code>label</code> ?', choix: ['À choisir la couleur', 'À envoyer le formulaire', 'À relier le texte au champ qui a cet <code>id</code>'], bonne: 2, explication: 'Le clic sur le texte vise le champ, et le lecteur d’écran l’annonce.' },
    { id: 'post', q: 'Quelle méthode pour un mot de passe ?', choix: ['<code>get</code>', '<code>post</code>', 'Peu importe'], bonne: 1, explication: 'Avec <code>get</code>, il apparaîtrait dans l’adresse.' },
    { id: 'required', q: 'Avec <code>required</code>, le serveur n’a plus besoin de vérifier.', vf: false, explication: 'Une demande peut être envoyée sans la page. Le serveur revérifie toujours.' }
  ],
  retenir: ['Un formulaire : des champs avec un <code>name</code>, des <code>label</code>, un bouton.', '<code>get</code> met les valeurs dans l’adresse, <code>post</code> dans le corps.', 'Le navigateur aide, le serveur vérifie.']
});
