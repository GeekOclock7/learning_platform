COURS.registre.notion({
  id: 'donnees-personnelles', titre: 'Protecting personal data', synonymes: ['gdpr', 'privacy', 'pseudonymization', 'data minimization', 'retention'],
  theme: 'communaute', niveau: 'intermédiaire', duree: '9 min', avant: ['hachage', 'base-de-donnees'],
  resume: 'You’ll be able to decide which information to keep, in what form and for how long.',
  html: String.raw`
<p><b>Personal data</b> relates to a person who can be recognized: a name, an email address, but often an IP address too. In Europe, a law governs its use: the <b>GDPR</b>. This lesson gives basics, not legal advice.</p>
<h2>The best data is the data you don’t have</h2>
<p>Before adding a field to a form, ask yourself what it’s for. What you don’t keep can’t be stolen. This principle is called <b>data minimization</b>.</p>
<div class="analogie"><p>At a coat check, you get a hanger number. Nobody asks for your address to keep a coat.</p></div>
<h2>Counting without recognizing</h2>
<p>To know whether a visitor already came today, you don’t need their IP address. You keep a <b>hash</b>, calculated with a secret. It lets you say “it’s the same one” without showing the address. This is called <b>pseudonymization</b>.</p>
<p>If the secret changes every day and the old one is erased, yesterday’s visit can no longer be linked to today’s.</p>
<h2>Beware of false guarantees</h2>
<p>A hash <b>without</b> a secret protects an IP address poorly: there is a limited number of them, and a program can try them all. And pseudonymized data still needs protection, because the secret can still make the link.</p>
<h2>Planning the end</h2>
<ul><li>Set a <b>duration</b>: erasing must happen on its own;</li><li>explain on a page what you keep, why and for how long;</li><li>let everyone see, correct and delete what concerns them.</li></ul>
<h2>Legal pages</h2>
<p>A public site usually shows three pages, linked from the bottom of every page:</p>
<ul><li><b>the legal notice</b>: who publishes the site, who hosts it, how to contact them;</li><li><b>the privacy policy</b>: which data is kept, why, for how long, who receives it, and how to exercise your rights;</li><li><b>the terms of use</b>: the rules for members, for example about comments.</li></ul>
<p>A visible update date shows that the text follows the site’s changes. If a page is translated, you state which version prevails.</p>`,
  ateliers: [
    { id: 'effacer', type: 'javascript', titre: 'Respect the duration', consigne: '<p>Complete <code>cleanUp</code>: keep only the visits from <b>30 days ago or less</b>. <code>day</code> is the number of the day of the visit.</p>', indice: '<code>return visits.filter(v =&gt; today - v.day &lt;= 30);</code>', depart: 'const visits = [\n  { hash: "a1", day: 10 },\n  { hash: "b2", day: 75 },\n  { hash: "c3", day: 98 }\n];\n\nfunction cleanUp(visits, today) {\n  return visits;\n}\n\nconsole.log(cleanUp(visits, 100));', solution: 'const visits = [\n  { hash: "a1", day: 10 },\n  { hash: "b2", day: 75 },\n  { hash: "c3", day: 98 }\n];\n\nfunction cleanUp(visits, today) {\n  return visits.filter(v => today - v.day <= 30);\n}\n\nconsole.log(cleanUp(visits, 100));', attendu: { tests: [{ expression: 'cleanUp(visits, 100).map(v => v.hash).join()', vaut: 'b2,c3', message: 'On day 100, b2 and c3 must remain.' }, { expression: 'cleanUp([{ hash: "x", day: 70 }], 100).length', vaut: 1, message: 'Exactly 30 days: the visit is still kept.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Keeping everything “just in case”.</b> The more you keep, the more damage a leak does.</li>
<li><b>Forgetting the copies.</b> Data erased from the site may remain in backups and logs. Plan how long those last too.</li></ul>`,
  questions: [
    { id: 'minimum', q: 'You send a newsletter. What do you need?', choix: ['The email address', 'The date of birth', 'The phone number'], bonne: 0, explication: 'The rest isn’t needed for sending.' },
    { id: 'ip', q: 'Why add a secret to the hash of an IP address?', choix: ['To shorten it', 'So nobody can find it by trying every address', 'To display it'], bonne: 1, explication: 'The number of possible addresses is limited.' },
    { id: 'duree', q: 'A retention period should be applied automatically.', vf: true, explication: 'Otherwise, people forget, and data piles up.' }
  ],
  retenir: ['Only ask for what is really useful.', 'A hash with a secret lets you count without revealing.', 'Every piece of data has an end date.']
});
