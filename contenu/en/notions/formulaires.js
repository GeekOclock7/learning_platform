COURS.registre.notion({
  id: 'formulaires', titre: 'HTML forms', synonymes: ['form', 'input', 'label', 'field', 'submit button'],
  theme: 'page-web', niveau: 'débutant', duree: '9 min', avant: ['page-html', 'http'],
  resume: 'You’ll be able to build a clear form, and know what goes to the server when you click “Send”.',
  html: String.raw`
<p>A <b>form</b> gathers fields to fill in and a button to send them: login, search, comment.</p>
<pre>&lt;form action="/signup" method="post"&gt;
  &lt;label for="nickname"&gt;Nickname&lt;/label&gt;
  &lt;input id="nickname" name="nickname" required&gt;

  &lt;label for="mail"&gt;Email&lt;/label&gt;
  &lt;input id="mail" name="mail" type="email"&gt;

  &lt;button&gt;Sign up&lt;/button&gt;
&lt;/form&gt;</pre>
<h2>The pieces</h2>
<ul><li><code>&lt;form&gt;</code>: <code>action</code> says where to send, <code>method</code> how.</li><li><code>&lt;input&gt;</code>: a field. Its <code>name</code> is the name the value is sent under.</li><li><code>&lt;label&gt;</code>: the field’s text. Its <code>for</code> repeats the field’s <code>id</code>: clicking the text puts the cursor in the field, and a screen reader knows what to announce.</li><li><code>&lt;button&gt;</code>: inside a form, it sends it.</li></ul>
<h2>Field types</h2>
<table><tr><th>type</th><th>For</th></tr><tr><td><code>text</code></td><td>text, by default</td></tr><tr><td><code>email</code></td><td>an address; phones show a keyboard with @</td></tr><tr><td><code>password</code></td><td>a password, hidden</td></tr><tr><td><code>number</code></td><td>a number</td></tr><tr><td><code>checkbox</code></td><td>a checkbox</td></tr></table>
<p>Other elements exist: <code>&lt;textarea&gt;</code> for a long text, <code>&lt;select&gt;</code> for a list of choices.</p>
<h2>GET or POST?</h2>
<p>With <code>get</code>, the values go into the address: <code>/search?q=zelda</code>. That’s perfect for a search, because you can share the address. With <code>post</code>, they go in the body of the request, outside the address: that’s the choice for a password or anything that changes data. It isn’t secret for all that: HTTPS is what encrypts the journey.</p>
<h2>Checking twice</h2>
<p><code>required</code> or <code>type="email"</code> make the browser check before sending: it’s comfortable. But anyone can send a request without going through the page. So the server must <b>always</b> check again.</p>`,
  ateliers: [
    { id: 'contact', type: 'page', titre: 'A contact form', consigne: '<p>Complete the form: a required <code>email</code> field with its <code>label</code>, then a submit button. The form must be sent with <code>post</code>.</p>', indice: '<code>&lt;form method="post"&gt;</code>, then <code>&lt;label for="mail"&gt;Email&lt;/label&gt;&lt;input id="mail" name="mail" type="email" required&gt;</code> and <code>&lt;button&gt;Send&lt;/button&gt;</code>.', depart: '<h1>Contact us</h1>\n<form action="/contact">\n  \n</form>\n', solution: '<h1>Contact us</h1>\n<form action="/contact" method="post">\n  <label for="mail">Email</label>\n  <input id="mail" name="mail" type="email" required>\n  <button>Send</button>\n</form>\n', attendu: { tests: [{ expression: '(document.querySelector("form")?.getAttribute("method") || "").toLowerCase()', vaut: 'post', message: 'The form needs <code>method="post"</code>.' }, { expression: '!!document.querySelector("form input[type=email][name][required]")', vaut: true, message: 'You need a <code>type="email"</code> field, with a <code>name</code> and <code>required</code>.' }, { expression: '(() => { const i = document.querySelector("input[type=email]"); return !!(i && i.id && document.querySelector("label[for=\\"" + i.id + "\\"]")); })()', vaut: true, message: 'The field needs an <code>id</code> and a <code>label</code> whose <code>for</code> repeats that <code>id</code>.' }, { expression: '!!document.querySelector("form button, form input[type=submit]")', vaut: true, message: 'The submit button is missing.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Forgetting the <code>name</code>.</b> A field without a <code>name</code> isn’t sent.</li>
<li><b>Relying on the browser’s checks.</b> They can be bypassed in a second. The server checks everything again.</li></ul>`,
  questions: [
    { id: 'label', q: 'What is a <code>label</code>’s <code>for</code> attribute for?', choix: ['Choosing the color', 'Sending the form', 'Linking the text to the field with that <code>id</code>'], bonne: 2, explication: 'Clicking the text targets the field, and the screen reader announces it.' },
    { id: 'post', q: 'Which method for a password?', choix: ['<code>get</code>', '<code>post</code>', 'It doesn’t matter'], bonne: 1, explication: 'With <code>get</code>, it would show in the address.' },
    { id: 'required', q: 'With <code>required</code>, the server no longer needs to check.', vf: false, explication: 'A request can be sent without the page. The server always checks again.' }
  ],
  retenir: ['A form: fields with a <code>name</code>, <code>label</code>s, a button.', '<code>get</code> puts the values in the address, <code>post</code> in the body.', 'The browser helps, the server checks.']
});
