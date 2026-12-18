COURS.registre.notion({
  id: 'encodage', titre: 'How text becomes numbers', synonymes: ['encoding', 'utf-8', 'unicode', 'base64', 'hexadecimal'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '9 min', avant: ['texte', 'recevoir-fichiers'],
  resume: 'You’ll know why accents sometimes display badly, and be able to recognize UTF-8, hexadecimal and Base64.',
  html: String.raw`
<p>A computer only knows numbers. So each character gets a number. <b>Unicode</b> gives a number to almost every character in the world: letters, accents, ideograms, emojis.</p>
<h2>UTF-8</h2>
<p>Then these numbers have to be written as bytes: that’s the <b>encoding</b>. A byte is a small packet of 8 digits, each 0 or 1. The most common one is <b>UTF-8</b>. A simple letter takes one byte, an “&eacute;” takes two, an emoji four.</p>
<p>If a file written in UTF-8 is read with another encoding, “&eacute;” becomes “&Atilde;&copy;”. When you see these strange signs, think about the encoding first.</p>
<h2>Counting characters</h2>
<p>In JavaScript, <code>"😀".length</code> is <b>2</b>, not 1. <code>length</code> counts internal pieces, not what a human sees. To count for real, you use <code>Intl.Segmenter</code>, which recognizes visible characters.</p>
<h2>Writing bytes with text</h2>
<table><tr><th>Notation</th><th>Principle</th><th>Example</th></tr><tr><td>hexadecimal</td><td>16 signs, from 0 to F; two per byte</td><td><code>ff</code> is 255</td></tr><tr><td>Base64</td><td>64 signs; 3 bytes become 4 signs</td><td><code>btoa("Lea")</code> gives <code>TGVh</code></td></tr><tr><td>Base64URL</td><td>Base64 without <code>+</code> or <code>/</code>, to fit in an address</td><td>tokens, links</td></tr></table>
<p>Base64 lets bytes travel where only text can go: an image in an email, a token in an address. It is <b>not</b> encryption: anyone can decode it.</p>`,
  ateliers: [
    { id: 'decoder', type: 'javascript', titre: 'Encoding isn’t hiding', consigne: '<p><code>btoa</code> writes text in Base64, <code>atob</code> does the reverse. Complete <code>decode</code>, and notice that no key is needed.</p>', indice: '<code>return atob(text);</code>', depart: 'const hidden = btoa("password");\nconsole.log(hidden);\n\nfunction decode(text) {\n  return text;\n}\n\nconsole.log(decode(hidden));', solution: 'const hidden = btoa("password");\nconsole.log(hidden);\n\nfunction decode(text) {\n  return atob(text);\n}\n\nconsole.log(decode(hidden));', attendu: { tests: [{ expression: 'decode(btoa("password"))', vaut: 'password', message: 'The original text should come back.' }, { expression: 'decode("TGVh")', vaut: 'Lea', message: '“TGVh” is “Lea” in Base64.' }] }, bravo: 'No key, no secret: Base64 is just another way of writing.' }
  ],
  pieges: String.raw`<ul><li><b>Believing Base64 hides something.</b> <code>atob</code> decodes it in one line.</li>
<li><b>Cutting text at a <code>length</code> count.</b> You may cut an emoji in two and show a broken sign.</li></ul>`,
  questions: [
    { id: 'utf8', q: '“&eacute;” shows as “&Atilde;&copy;”. Likely cause?', choix: ['A wrong encoding when reading', 'A virus', 'A full disk'], bonne: 0, explication: 'The file was read as if it weren’t UTF-8.' },
    { id: 'longueur', q: 'What is <code>"😀".length</code> in JavaScript?', choix: ['1', '2', '4'], bonne: 1, explication: '<code>length</code> doesn’t count what a human sees.' },
    { id: 'base64', q: 'Base64 protects a password.', vf: false, explication: 'It’s a way of writing, not a secret.' }
  ],
  retenir: ['Unicode numbers characters, UTF-8 writes them as bytes.', '<code>length</code> doesn’t always count what you see.', 'Base64 and hexadecimal write bytes as text, without hiding anything.']
});
