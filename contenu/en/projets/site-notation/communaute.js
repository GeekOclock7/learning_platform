COURS.registre.chapitre({
  id: 'communaute', projet: 'site-notation', titre: 'Comments, player ratings and moderation',
  resume: 'You’ll be able to let members speak while keeping the place pleasant.',
  notions: ['moderation', 'validation', 'limiter-essais', 'texte', 'evolution-base'],
  exemples: {
    'moderation': { section: 'report-then-decide', texte: 'clues for the administrator, never an automatic penalty.' },
    'validation': { section: 'a-clean-comment', texte: 'a text cleaned, then checked by the server.' },
    'limiter-essais': { section: 'a-clean-comment', texte: 'a limited pace, with a kind message.' },
    'texte': { section: 'the-players-rating', texte: '“7,5” and “7.5” understood the same way.' },
    'evolution-base': { section: 'supporting-the-site', texte: 'a column added with a default value.' }
  },
  html: String.raw`
<div class="note"><p>The precise rules against abuse are not given: knowing them would help people get around them.</p></div>
<h2>A clean comment</h2>
<p>Only members with a confirmed address can comment, and a brand-new account has to wait. The text then goes through several steps:</p>
<ol><li>remove invisible characters and extra blank lines;</li>
<li>check its length;</li>
<li>check that the person isn’t writing too fast;</li>
<li>save it as plain text.</li></ol>
<p>The page shows these rules along the way, to help. But the server decides. When the limit is reached, the message stays kind: most of the time, it’s someone enthusiastic, not a robot.</p>
<h2>The players’ rating</h2>
<p>A member can rate a game with the same grid as the reviewers, in a simpler form. It takes at least three categories for their rating to count.</p>
<p>In France, people write “7,5”. JavaScript expects “7.5”. The site accepts both and changes the comma to a dot. Refusing the comma would be easy for the programmer, and annoying for everyone else.</p>
<p>The average only shows from five members up. With two opinions, it would mean nothing.</p>
<h2>Report, then decide</h2>
<p>A button lets people report a text or an account, with a reason: spam, offensive, false, other. You can’t report your own content.</p>
<p>The administrator also sees recent sign-ups, with <b>clues</b> when something looks unusual. A comment in the code states that these are only clues: a person decides whether to suspend.</p>
<p>Every decision is noted in a log: who, what, why. It lets you explain yourself and correct a mistake.</p>
<h2>What a stranger sees</h2>
<p>Reviewers’ detailed remarks, question by question, are reserved for members. They aren’t just hidden: they are <b>not sent</b> in a visitor’s page. Text hidden with CSS can be read in two clicks.</p>
<h2>Supporting the site</h2>
<p>The site has neither ads nor affiliate links. A box offers to support it, but only if a support link is set: otherwise, the component returns nothing. The link opens with <code>rel="noopener noreferrer"</code>, and a “Why?” page explains what the money is for. The click is measured with the box’s location, to know which one makes people want to help.</p><p>A “Supporter” badge is granted by hand by the administrator. It thanks publicly, without giving any advantage on scores. It was added to the database by a migration:</p><pre>ALTER TABLE users ADD COLUMN supporter INTEGER NOT NULL DEFAULT 0</pre><p><code>DEFAULT 0</code> gives a value to every existing account, without errors.</p>`,
  ateliers: [
    { id: 'exercice-virgule', type: 'javascript', titre: 'Understanding “7,5”', consigne: '<p>Complete <code>readScore</code>: it accepts a comma or a dot, and returns <code>null</code> if the score isn’t between 0 and 10 in half points.</p>', indice: '<code>const n = Number(text.replace(",", "."));</code> then <code>return n &gt;= 0 &amp;&amp; n &lt;= 10 &amp;&amp; Number.isInteger(n * 2) ? n : null;</code>', depart: 'function readScore(text) {\n  return Number(text);\n}\n\nconsole.log(readScore("7,5"), readScore("12"));', solution: 'function readScore(text) {\n  const n = Number(text.replace(",", "."));\n  return n >= 0 && n <= 10 && Number.isInteger(n * 2) ? n : null;\n}\n\nconsole.log(readScore("7,5"), readScore("12"));', attendu: { tests: [{ expression: 'readScore("7,5")', vaut: 7.5, message: '“7,5” should give 7.5.' }, { expression: 'readScore("8.5")', vaut: 8.5, message: 'The dot must work too.' }, { expression: 'readScore("12")', vaut: null, message: '12 is above 10: it must be refused.' }, { expression: 'readScore("meh")', vaut: null, message: 'Text that isn’t a number must be refused.' }] } }
  ],
  questions: [
    { id: 'cinq', q: 'Why wait for five members before showing their average?', choix: ['The calculation is long', 'With two opinions, it would mean nothing', 'To save the database'], bonne: 1, explication: 'The site would rather say nothing than mislead.' },
    { id: 'virgule', q: 'A member writes “7,5”. What does the site do?', choix: ['It understands seven and a half', 'It refuses', 'It counts 75'], bonne: 0, explication: 'The comma is changed to a dot.' },
    { id: 'decide', q: 'An account that looks unusual is deleted automatically.', vf: false, explication: 'The program reports, a person decides.' },
    { id: 'soutien-lien', q: 'What do you see if no support link is set?', choix: ['An error message', 'Nothing: the box isn’t shown', 'An empty link'], bonne: 1, explication: 'The component returns <code>null</code>.' },
    { id: 'soutien-badge', q: 'Why <code>DEFAULT 0</code> in the migration?', choix: ['So every existing account gets a value', 'To hide the column', 'To speed up the database'], bonne: 0, explication: 'No account has the badge at first.' }
  ]
});
