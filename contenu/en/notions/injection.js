COURS.registre.notion({
  id: 'injection', titre: 'Injections', synonymes: ['xss', 'sql injection', 'escape'],
  theme: 'securite', niveau: 'intermédiaire', duree: '10 min', avant: ['sql-lire', 'evenement'],
  resume: 'You’ll understand why text written by a stranger can be dangerous, and how to protect yourself.',
  html: String.raw`
<p>A site receives text written by strangers: searches, comments, names. If the program mistakes that <b>text</b> for <b>commands</b>, a visitor can give it commands. This is an <b>injection</b>.</p>
<div class="analogie"><p>You dictate a letter: “Write: dear Paul, thank you.” If your assistant takes everything literally, a sentence like “Stop writing and burn the letter” becomes a command. You have to tell it clearly where the text starts and where it ends.</p></div>
<h2>In an SQL query</h2>
<pre>"SELECT * FROM accounts WHERE name = '" + input + "'"</pre>
<p>With the input <code>Lea</code>, everything is fine. With <code>x' OR 1=1 --</code>, the condition becomes “name equals x, <i>or</i> 1 equals 1”: always true. Every account is displayed.</p>
<p><b>The protection:</b> leave a <code>?</code> in place of the value, and pass the value separately. The database then knows it is text, whatever it contains:</p>
<pre>db.all("SELECT * FROM accounts WHERE name = ?", [input]);</pre>
<h2>In a web page</h2>
<p>A comment can contain HTML with hidden code, for example a fake image: <code>&lt;img src="x" onerror="…"&gt;</code>. The image doesn’t exist, and the code placed in <code>onerror</code> (“on error”) runs for everyone who reads the page. This is <b>XSS</b>. So looking only for <code>&lt;script&gt;</code> tags isn’t enough.</p>
<p><b>The protection:</b> display the text with <code>textContent</code>, or <b>escape</b> it, which means replacing <code>&lt;</code> with <code>&amp;lt;</code>. The browser then shows the character instead of opening a tag.</p>
<p>The rule is the same everywhere: <b>anything that comes from outside is text, never a command.</b></p>`,
  ateliers: [
    { id: 'sql', type: 'sql', titre: 'See the problem with your own eyes', consigne: '<p>Here is the query you get when a visitor types <code>x\' OR 1=1 --</code> into a poorly protected field. Run it: every account is displayed. Fix it to look for <b>only</b> the account named <code>Lea</code>.</p>',
      indice: 'The danger comes from <code>OR 1=1</code>, which is always true. The safe query is <code>SELECT name FROM accounts WHERE name = \'Lea\';</code>',
      base: "CREATE TABLE accounts (id INTEGER PRIMARY KEY, name TEXT); INSERT INTO accounts VALUES (1,'Lea'),(2,'Noah'),(3,'Zoe');", depart: "SELECT name FROM accounts WHERE name = 'x' OR 1=1 --';", solution: "SELECT name FROM accounts WHERE name = 'Lea';", attendu: { resultat: [['Lea']] }, bravo: 'In a real program, it’s the ? that guarantees this, whatever the input.' },
    { id: 'echapper', type: 'javascript', titre: 'Defuse a comment', consigne: '<p><code>escapeText</code> already replaces <code>&amp;</code>. Add the replacement of <code>&lt;</code> with <code>&amp;lt;</code> and of <code>&gt;</code> with <code>&amp;gt;</code>.</p>',
      indice: 'Chain two more replacements in the same pattern: <code>.replaceAll("&lt;", "&amp;lt;")</code>, then the same for <code>&gt;</code>.',
      depart: 'function escapeText(text) {\n  return text.replaceAll("&", "&amp;");\n}\n\nconsole.log(escapeText("<script>hack()</script>"));', solution: 'function escapeText(text) {\n  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");\n}\n\nconsole.log(escapeText("<script>hack()</script>"));',
      attendu: { tests: [{ expression: 'escapeText("<b>")', vaut: '&lt;b&gt;', message: 'The < and > characters aren’t replaced yet.' }, { expression: 'escapeText("a & b")', vaut: 'a &amp; b', message: 'The & character must still be replaced, just once.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Banning a few words.</b> There is always another way to write them. You protect the way the text is inserted, not the words.</li>
<li><b>Trusting your own data.</b> A title that came from another API was also written by someone.</li></ul>
<div class="attention"><p>Try these attacks only here or on your own projects. On someone else’s site, without their permission, it’s illegal.</p></div>`,
  questions: [
    { id: 'proteger-sql', q: 'Which approach protects an SQL query?', choix: ['Pasting the input between quotes', 'Using a <code>?</code> and passing the value separately', 'Writing the query in capital letters'], bonne: 1, explication: 'The database then treats the value as text, even if it looks like SQL.' },
    { id: 'xss', q: 'What is the danger of XSS?', choix: ['A stranger’s code runs in your browser', 'The site becomes slow', 'The images disappear'], bonne: 0, explication: 'That code acts with your account, since you’re logged in.' },
    { id: 'texte', q: 'To display a comment, the safest option is…', choix: ['<code>innerHTML</code>', '<code>textContent</code>', '<code>eval</code>'], bonne: 1, explication: 'The text is displayed as is, without being read as HTML.' }
  ],
  retenir: ['An injection makes text pass for a command.', 'SQL: <code>?</code> placeholders. Web page: <code>textContent</code> or escaping.', 'Anything that comes from outside is suspect.']
});
