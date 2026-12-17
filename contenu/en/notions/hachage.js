COURS.registre.notion({
  id: 'hachage', titre: 'Hashing', synonymes: ['hash', 'bcrypt', 'salt'],
  theme: 'securite', niveau: 'intermédiaire', duree: '8 min', avant: ['authentification'],
  resume: 'You’ll understand how a site checks your password without knowing it.',
  html: String.raw`
<p>A serious site never stores your password. If its database were stolen, all the passwords would be stolen too. It stores a <b>hash</b>, obtained through <b>hashing</b>.</p>
<p>Hashing turns a text into a string of characters, with three properties:</p>
<ul><li>the same text always gives the same hash;</li><li>a text that differs only slightly gives a completely different hash;</li><li>you can’t go back from the hash to the text.</li></ul>
<div class="analogie"><p>Put an orange in a blender and you get juice. The same orange always gives the same juice, but nobody can rebuild the orange.</p></div>
<h2>Checking without knowing</h2>
<ol><li>When you sign up, the site computes the hash of the password and stores only that.</li><li>When you log in, it computes the hash of what you just typed.</li><li>If the two match, the password is correct.</li></ol>
<h2>Slowing down thieves</h2>
<p>A thief can compute the hash of millions of common passwords and compare. To prevent this, sites use methods that are deliberately <b>slow</b>, such as <b>bcrypt</b> or <b>Argon2</b>. They also add a <b>salt</b>, a bit of random text, different for each account: two people with the same password then have different hashes.</p>
<h2>Another use</h2>
<p>The hash of a file changes with the slightest change to its content. It is used to check that a download isn’t corrupted, or to recognize a version.</p>
<h2>Comparing without giving clues</h2>
<p>An ordinary comparison stops at the first difference. By measuring the response time, an attacker could guess they’re getting closer. So you use a <b>constant-time</b> comparison, which takes just as long in every case. bcrypt and <b>scrypt</b>, another slow method included with Node.js, come with tools for this.</p>`,
  ateliers: [{ id: 'comparer', type: 'javascript', titre: 'Compare hashes', consigne: '<p>Here, <code>hash</code> is a tiny hash function <b>for practice</b>, far too weak for a real site. Fix <code>login</code>: it must compare the hash of what was typed with the stored hash.</p>',
    indice: 'Don’t compare <code>typed</code> directly: compare <code>hash(typed)</code> with <code>stored</code>.',
    depart: '// Practice hash, never use it for real\nfunction hash(text) {\n  let h = 7;\n  for (const c of text) { h = (h * 31 + c.charCodeAt(0)) % 1000003; }\n  return h;\n}\n\nconst stored = hash("sunshine42");\nconst login = (typed) => typed === stored;\n\nconsole.log(stored);\nconsole.log(login("sunshine42"), login("sunshine43"));', solution: 'function hash(text) {\n  let h = 7;\n  for (const c of text) { h = (h * 31 + c.charCodeAt(0)) % 1000003; }\n  return h;\n}\n\nconst stored = hash("sunshine42");\nconst login = (typed) => hash(typed) === stored;\n\nconsole.log(stored);\nconsole.log(login("sunshine42"), login("sunshine43"));',
    attendu: { tests: [{ expression: 'login("sunshine42")', vaut: true, message: 'The right password should be accepted.' }, { expression: 'login("sunshine43")', vaut: false, message: 'A wrong password should be rejected.' }] }, bravo: 'The site stored only a number, never the password.' }],
  pieges: String.raw`<ul><li><b>Hashing is not encrypting.</b> Encrypted text can be decrypted with the right key. A hash never can.</li>
<li><b>A site that emails you your password</b> isn’t protecting it properly: it should be unable to retrieve it.</li></ul>`,
  questions: [
    { id: 'retour', q: 'Can you recover a password from its hash by reversing the calculation?', choix: ['Yes, easily', 'No, you can only try passwords and compare', 'Yes, if you’re an administrator'], bonne: 1, explication: 'That’s why a long, uncommon password holds up much better.' },
    { id: 'lent', q: 'Why choose a slow hash for passwords?', choix: ['To save electricity', 'To hinder people who try millions of them', 'Because it’s shorter'], bonne: 1, explication: 'A fraction of a second doesn’t bother a person, but it bothers a thief a lot.' },
    { id: 'sel', q: 'Thanks to the salt, two accounts with the same password have different hashes.', vf: true, explication: 'The salt is a random piece of text, specific to each account.' }
  ],
  retenir: ['A site stores the hash, never the password.', 'A hash can’t be decrypted.', 'For passwords: a slow hash, with a salt.']
});
