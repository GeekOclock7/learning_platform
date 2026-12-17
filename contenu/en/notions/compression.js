COURS.registre.notion({
  id: 'compression', titre: 'Making things smaller: compression', synonymes: ['gzip', 'zip', 'archive', 'tar.gz'],
  theme: 'page-web', niveau: 'débutant', duree: '7 min', avant: ['http', 'boucle'],
  resume: 'You’ll know why a compressed file is smaller, and when it helps.',
  html: String.raw`
<p>Text repeats itself a lot. To <b>compress</b> is to write those repetitions in a shorter way, then recover them exactly.</p>
<div class="analogie"><p>Instead of dictating “blue, blue, blue, blue, red”, you say “four blues, one red”. It’s shorter, and nothing is lost.</p></div>
<h2>Two families</h2>
<table><tr><th>Family</th><th>You get back…</th><th>Examples</th></tr><tr><td>Lossless</td><td>exactly the original</td><td>ZIP, gzip, PNG</td></tr><tr><td>Lossy</td><td>a very close version</td><td>JPEG, MP3</td></tr></table>
<p>A program or a database can’t stand any loss: one wrong character, and everything is damaged.</p>
<h2>On the web</h2>
<p>A server can compress its responses with <b>gzip</b>. The browser says in its request that it can read them, and decompresses them by itself. A JavaScript file often becomes three or four times lighter: the page arrives faster, especially on a phone.</p>
<h2>Several files in one</h2>
<p>An <b>archive</b> gathers a whole folder into a single file. On Windows, it’s a <code>.zip</code>. On Linux, you often see <code>.tar.gz</code>: <code>tar</code> gathers, <code>gz</code> compresses.</p>`,
  ateliers: [
    { id: 'repetitions', type: 'javascript', titre: 'Counting repetitions', consigne: '<p><code>compress("aaab")</code> must give <code>"a3b1"</code>: each letter, followed by how many times it repeats. Complete the missing part.</p>', indice: 'When the next letter is different, add the letter and its count: <code>result = result + text[i] + count;</code> then reset <code>count = 1;</code>', depart: 'function compress(text) {\n  let result = "", count = 1;\n  for (let i = 0; i < text.length; i++) {\n    if (text[i] === text[i + 1]) {\n      count++;\n    } else {\n      // To complete\n    }\n  }\n  return result;\n}\n\nconsole.log(compress("aaab"));', solution: 'function compress(text) {\n  let result = "", count = 1;\n  for (let i = 0; i < text.length; i++) {\n    if (text[i] === text[i + 1]) {\n      count++;\n    } else {\n      result = result + text[i] + count;\n      count = 1;\n    }\n  }\n  return result;\n}\n\nconsole.log(compress("aaab"));', attendu: { tests: [{ expression: 'compress("aaab")', vaut: 'a3b1', message: '“aaab” should give “a3b1”.' }, { expression: 'compress("zzzzzzoo")', vaut: 'z6o2', message: '“zzzzzzoo” should give “z6o2”.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Compressing a JPEG photo in a ZIP.</b> It’s already compressed: you’ll gain almost nothing.</li>
<li><b>Believing a ZIP protects.</b> Compressing isn’t encrypting. Without a password, anyone can open it.</li></ul>`,
  questions: [
    { id: 'perte', q: 'Why must a program be compressed without loss?', choix: ['A single changed character can break it', 'It’s faster', 'Programs are small'], bonne: 0, explication: 'You must recover exactly the original.' },
    { id: 'deja', q: 'You put a JPEG photo in a ZIP. It becomes…', choix: ['ten times smaller', 'barely smaller', 'unreadable'], bonne: 1, explication: 'The repetitions were already removed.' },
    { id: 'archive', q: 'An archive gathers several files into one.', vf: true, explication: 'It’s handy for copying or sending a folder.' }
  ],
  retenir: ['Compressing means writing repetitions in a shorter way.', 'Lossless for data, lossy for photos and sound.', 'Compressing is not protecting.']
});
