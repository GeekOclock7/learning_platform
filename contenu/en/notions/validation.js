COURS.registre.notion({
  id: 'validation', titre: 'Checking what a visitor sends', synonymes: ['validation', 'allowlist', 'user input', 'form'],
  theme: 'securite', niveau: 'intermédiaire', duree: '8 min', avant: ['injection', 'expression-reguliere'],
  resume: 'You’ll be able to decide what a server accepts, and refuse the rest clearly.',
  html: String.raw`
<p>A form asks for an age. The server may receive “34”, “thirty”, a thousand pages of text, or nothing at all. Everything that comes from outside must be <b>checked</b> before it is used.</p>
<div class="analogie"><p>At the airport, every bag goes through screening, even a smiling traveler’s. You don’t judge the person, you check the bag.</p></div>
<h2>Two places, only one that counts</h2>
<p>In the browser, a check helps the visitor: they see their mistake right away. But it can be bypassed by sending the request without using the page. Only the check on the <b>server</b> protects.</p>
<h2>Saying what is allowed</h2>
<p>An <b>allowlist</b> names what you accept. Everything else is refused. It’s safer than listing the dangers: you would always forget one.</p>
<pre>const COLORS = ["red", "green", "blue"];
if (!COLORS.includes(choice)) return "Unknown color";</pre>
<h2>Four questions to ask</h2>
<ul><li>Is it the right <b>type</b>: a number, text, a date?</li><li>Is the <b>size</b> reasonable?</li><li>Is the <b>value</b> possible: a negative age, a February 31?</li><li>Does this person have the <b>right</b> to act on this item?</li></ul>
<h2>Links too</h2>
<p>A link can start with <code>javascript:</code> and run code when clicked. So you only accept <code>https:</code> and <code>http:</code>.</p>`,
  ateliers: [
    { id: 'pseudo', type: 'javascript', titre: 'Accept a username', consigne: '<p>A username has <b>3 to 20</b> characters: only unaccented letters, digits and the <code>_</code> sign. Complete the pattern.</p>', indice: '<code>/^[A-Za-z0-9_]{3,20}$/</code>: <code>^</code> and <code>$</code> force a check of the whole text.', depart: 'const isValidName = (s) => /[a-z]/.test(s);\n\nconsole.log(isValidName("emma_42"));\nconsole.log(isValidName("<b>emma</b>"));', solution: 'const isValidName = (s) => /^[A-Za-z0-9_]{3,20}$/.test(s);\n\nconsole.log(isValidName("emma_42"));\nconsole.log(isValidName("<b>emma</b>"));', attendu: { tests: [{ expression: 'isValidName("emma_42")', vaut: true, message: '“emma_42” should be accepted.' }, { expression: 'isValidName("<b>emma</b>")', vaut: false, message: 'The < and > signs must be refused.' }, { expression: 'isValidName("ab")', vaut: false, message: 'Two characters is too short.' }, { expression: 'isValidName("a".repeat(21))', vaut: false, message: 'Above 20 characters, it must be refused.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Fixing things silently.</b> If you cut a text that is too long without saying so, the visitor loses their work. Explain what is refused.</li>
<li><b>Checking, then using the original value.</b> Keep and use the checked value, not the one received.</li></ul>`,
  questions: [
    { id: 'navigateur', q: 'A check in the browser is enough to protect the server.', vf: false, explication: 'A request can be sent without using the page.' },
    { id: 'liste', q: 'Which method is the safest?', choix: ['Forbidding known dangerous values', 'Accepting only the expected values', 'Accepting everything, then watching'], bonne: 1, explication: 'That’s an allowlist.' },
    { id: 'nettoyer', q: 'A link from a visitor starts with <code>javascript:</code>. What do you do?', choix: ['Refuse it', 'Show it in red', 'Shorten it'], bonne: 0, explication: 'It would run code when clicked.' }
  ],
  retenir: ['Everything that comes from outside is checked on the server.', 'List what is allowed, not what is forbidden.', 'Type, size, value, right.']
});
