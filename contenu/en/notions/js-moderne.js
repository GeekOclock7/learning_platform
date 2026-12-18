COURS.registre.notion({
  id: 'js-moderne', titre: 'Modern JavaScript shortcuts', synonymes: ['destructuring', 'spread syntax', 'optional chaining', '??'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '9 min', avant: ['objet', 'liste'],
  resume: 'You’ll be able to read the small notations you see everywhere: braces left of the equals sign, three dots, question marks.',
  html: String.raw`
<p>Recent JavaScript has added shortcuts. They do nothing new, but they make code shorter. You need to be able to read them.</p>
<h2>Taking fields out of an object</h2>
<pre>const player = { name: "Emma", score: 12 };
const { name, score } = player;   // name is "Emma", score is 12
const [first, second] = [5, 8];  // first is 5</pre>
<p>This is <b>destructuring</b>. The braces left of the equals sign say: “take these fields and put them in variables with the same name”.</p>
<h2>The three dots</h2>
<pre>const a = [1, 2];
const b = [...a, 3];                 // [1, 2, 3]
const copy = { ...player, score: 13 }; // same object, score changed</pre>
<p>The three dots <b>spread</b> a list or an object into another. It’s the usual way to make a modified copy without touching the original.</p>
<h2>The field that may not exist</h2>
<pre>player.address?.city      // undefined, without crashing
player.nickname ?? "Anonymous"   // "Anonymous" if nickname is missing</pre>
<p><code>?.</code> stops without an error if what comes before is empty. <code>??</code> gives a default value when the value is <code>null</code> or <code>undefined</code>. Unlike <code>||</code>, it keeps <code>0</code> and empty text.</p>
<h2>Text with blanks</h2>
<p>Between two backticks, <code>$&#123;…&#125;</code> inserts a value into a text: <code>&#96;Hello $&#123;name&#125;&#96;</code> gives “Hello Emma”.</p>`,
  ateliers: [
    { id: 'profil', type: 'javascript', titre: 'A modified copy', consigne: '<p>Complete <code>rename</code>: it returns a <b>copy</b> of the profile with the new nickname, without changing the original.</p>', indice: '<code>return { ...profile, nickname: newName };</code>', depart: 'function rename(profile, newName) {\n  profile.nickname = newName;\n  return profile;\n}\n\nconst me = { nickname: "emma", level: 3 };\nconsole.log(rename(me, "emmaB"), me);', solution: 'function rename(profile, newName) {\n  return { ...profile, nickname: newName };\n}\n\nconst me = { nickname: "emma", level: 3 };\nconsole.log(rename(me, "emmaB"), me);', attendu: { tests: [{ expression: 'rename({ nickname: "a", level: 3 }, "b")', vaut: { nickname: 'b', level: 3 }, message: 'The copy must have the new nickname and keep the rest.' }, { expression: '(() => { const o = { nickname: "a" }; rename(o, "b"); return o.nickname; })()', vaut: 'a', message: 'The original must not change.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Confusing <code>??</code> and <code>||</code>.</b> <code>score || 10</code> replaces a score of 0 with 10. <code>score ?? 10</code> keeps the 0.</li>
<li><b>Believing <code>...</code> makes a deep copy.</b> Objects stored inside stay shared between the original and the copy.</li></ul>`,
  questions: [
    { id: 'decomposer', q: 'After <code>const { name } = { name: "Zoe", age: 9 }</code>, what is <code>name</code>?', choix: ['{ name: "Zoe" }', '"Zoe"', '9'], bonne: 1, explication: 'Destructuring takes out the field with the same name.' },
    { id: 'defaut', q: 'What is <code>0 ?? 5</code>?', choix: ['5', 'null', '0'], bonne: 2, explication: '<code>??</code> only replaces <code>null</code> and <code>undefined</code>.' },
    { id: 'chaine', q: 'What is <code>[...[1, 2], 3]</code>?', choix: ['[1, 2, 3]', '[[1, 2], 3]', '6'], bonne: 0, explication: 'The three dots spread the list.' }
  ],
  retenir: ['<code>const { a } = object</code> takes a field into a variable.', '<code>...</code> spreads a list or an object.', '<code>?.</code> avoids crashing, <code>??</code> gives a default value.']
});
