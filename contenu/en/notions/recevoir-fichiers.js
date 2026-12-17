COURS.registre.notion({
  id: 'recevoir-fichiers', titre: 'Receiving a file safely', synonymes: ['upload', 'file upload', 'file signature', 'mime type'],
  theme: 'securite', niveau: 'avancé', duree: '8 min', avant: ['validation', 'fichier-dossier', 'http'],
  resume: 'You’ll be able to accept an image from a visitor without trusting it.',
  html: String.raw`
<p>A member sends a photo. Its name is <code>cat.jpg</code>. But the name proves nothing: any file can be renamed. A careful server checks the <b>content</b>.</p>
<h2>The first bytes</h2>
<p>A file is a series of numbers, called <b>bytes</b>. Most formats always start with the same ones. That’s their <b>signature</b>:</p>
<table><tr><th>Format</th><th>Start of the file</th></tr><tr><td>PNG</td><td><code>89 50 4E 47</code></td></tr><tr><td>JPEG</td><td><code>FF D8 FF</code></td></tr></table>
<p>These numbers are written in <b>hexadecimal</b>, with 16 signs, from 0 to 9 then from A to F. In JavaScript, they start with <code>0x</code>: <code>0x89</code> is 137.</p>
<div class="analogie"><p>A package is labeled “books”. At the checkpoint, it gets opened anyway.</p></div>
<h2>Five precautions</h2>
<ol><li>Limit the <b>size</b>, before reading it all;</li><li>recognize the format from its first bytes;</li><li>give the file a <b>new name</b>, chosen at random;</li><li>store it in a folder where nothing is executed;</li><li>check the right to see it before sending it to anyone.</li></ol>
<p>Why a new name? A name like <code>../../settings.txt</code> could leave the intended folder and replace one of the site’s files.</p>`,
  ateliers: [
    { id: 'octets', type: 'javascript', titre: 'Recognize an image', consigne: '<p>Complete <code>formatOf</code>: it receives the first bytes and returns <code>"png"</code>, <code>"jpeg"</code>, or <code>null</code> if the format is unknown.</p>', indice: 'For JPEG: <code>if (b[0] === 0xFF &amp;&amp; b[1] === 0xD8 &amp;&amp; b[2] === 0xFF) { return "jpeg"; }</code>', depart: 'function formatOf(b) {\n  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47) { return "png"; }\n  // To complete for JPEG\n  return "png";\n}\n\nconsole.log(formatOf([0xFF, 0xD8, 0xFF, 0xE0]));', solution: 'function formatOf(b) {\n  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47) { return "png"; }\n  if (b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF) { return "jpeg"; }\n  return null;\n}\n\nconsole.log(formatOf([0xFF, 0xD8, 0xFF, 0xE0]));', attendu: { tests: [{ expression: 'formatOf([0x89, 0x50, 0x4E, 0x47])', vaut: 'png', message: 'These bytes belong to a PNG.' }, { expression: 'formatOf([0xFF, 0xD8, 0xFF, 0xE0])', vaut: 'jpeg', message: 'These bytes belong to a JPEG.' }, { expression: 'formatOf([0x4D, 0x5A, 0x90, 0x00])', vaut: null, message: 'An unknown format must give null.' }] }, bravo: 'The last example is the start of a Windows program: it could have been named “photo.png”.' }
  ],
  pieges: String.raw`<ul><li><b>Trusting the type announced by the browser.</b> It comes from the visitor, like the rest.</li>
<li><b>Accepting every format.</b> List the ones you need, and refuse the others.</li></ul>`,
  questions: [
    { id: 'extension', q: 'A file is named <code>photo.png</code>. Is it necessarily an image?', choix: ['Yes, the extension proves it', 'No, you have to look at its content', 'Yes, if it’s small'], bonne: 1, explication: 'A name can be changed in a second.' },
    { id: 'nom', q: 'It’s better to choose the stored file’s name yourself.', vf: true, explication: 'A trapped name could target another folder.' },
    { id: 'taille', q: 'Why limit the size?', choix: ['To avoid filling up the memory or the disk', 'To keep the image sharp', 'To help the visitor'], bonne: 0, explication: 'A single huge upload could block the server.' }
  ],
  retenir: ['A file’s name proves nothing.', 'The first bytes show the real format.', 'Limited size, name chosen by the server.']
});
