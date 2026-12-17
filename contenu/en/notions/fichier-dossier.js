COURS.registre.notion({
  id: 'fichier-dossier', titre: 'Files and folders', synonymes: ['file', 'folder', 'directory'],
  theme: 'debuter', niveau: 'beginner', duree: '5 min', avant: [],
  resume: 'You will be able to say what a file, a folder, and an extension are, and why keeping them organized matters.',
  html: String.raw`
<p>Everything a computer keeps (a photo, a song, a text) is saved in a <b>file</b>. A file has a name and some content.</p>
<p>To find your way around, files are put into <b>folders</b>. A folder can hold files, but also other folders.</p>
<div class="analogie"><p>Picture a filing cabinet. Each sheet of paper is a file. The sheets are put into sleeves, and the sleeves into drawers: those are the folders.</p></div>
<p>You can draw this organization. Here, the names pushed to the right are <i>inside</i> the folder placed above them:</p>
<pre>Documents/
  invoice.pdf
  Vacation/
    beach.jpg
    list.txt</pre>
<p><code>beach.jpg</code> is therefore in <code>Vacation</code>, which is itself in <code>Documents</code>.</p>
<h2>The end of the name: the extension</h2>
<p>The letters after the last dot are called the <b>extension</b>. It tells you the type of content:</p>
<table><tr><th>Extension</th><th>Content</th></tr>
<tr><td><code>.txt</code></td><td>plain text, with no formatting</td></tr>
<tr><td><code>.jpg</code>, <code>.png</code></td><td>an image</td></tr>
<tr><td><code>.pdf</code></td><td>a document ready to read or print</td></tr>
<tr><td><code>.zip</code></td><td>several files gathered and shrunk into a single one</td></tr></table>
<p>Windows often hides the extension: you see <code>beach</code> although the full name is <code>beach.jpg</code>.</p>`,
  pieges: String.raw`<ul><li><b>Changing the extension does not transform the file.</b> Renaming <code>photo.jpg</code> to <code>photo.pdf</code> does not make it a PDF: it is like changing the label on a jam jar.</li>
<li><b>A ZIP file is not a folder.</b> You have to extract it before using what is inside. That is the case for these courses, by the way.</li></ul>`,
  questions: [
    { id: 'contenu', q: 'What can a folder contain?', choix: ['Only files', 'Files and other folders', 'Only images'], bonne: 1, explication: 'A folder holds files, but also other folders, just as a drawer holds sleeves.' },
    { id: 'extension', q: 'In <code>notes.txt</code>, what is the extension?', choix: ['<code>notes</code>', '<code>.txt</code>', '<code>notes.txt</code>'], bonne: 1, explication: 'The extension is the part after the last dot. Here, it shows plain text.' },
    { id: 'renommer', q: 'Renaming <code>image.png</code> to <code>image.pdf</code> turns it into a PDF document.', vf: false, explication: 'Only the name changes. The content is still an image, and a PDF reader will not know how to open it.' }
  ],
  ateliers: [],
  retenir: ['A file keeps content; a folder holds files and other folders.', 'The extension, after the last dot, shows the type of file.', 'Changing the name does not change the content.']
});
