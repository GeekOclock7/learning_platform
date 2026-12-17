COURS.registre.notion({
  id: 'fichier-dossier', titre: 'Fichiers et dossiers', synonymes: ['fichier', 'dossier', 'répertoire'],
  theme: 'debuter', niveau: 'débutant', duree: '5 min', avant: [],
  resume: 'Tu sauras dire ce qu’est un fichier, un dossier et une extension, et pourquoi leur rangement compte.',
  html: String.raw`
<p>Tout ce qu’un ordinateur garde (une photo, une chanson, un texte) est enregistré dans un <b>fichier</b>. Un fichier a un nom et un contenu.</p>
<p>Pour s’y retrouver, on range les fichiers dans des <b>dossiers</b>. Un dossier peut contenir des fichiers, mais aussi d’autres dossiers.</p>
<div class="analogie"><p>Imagine une armoire. Chaque feuille de papier est un fichier. Les feuilles sont rangées dans des pochettes, et les pochettes dans des tiroirs : ce sont les dossiers.</p></div>
<p>On peut dessiner ce rangement. Ici, les noms décalés vers la droite sont <i>à l’intérieur</i> du dossier placé au-dessus :</p>
<pre>Documents/
  facture.pdf
  Vacances/
    plage.jpg
    liste.txt</pre>
<p><code>plage.jpg</code> est donc dans <code>Vacances</code>, qui est lui-même dans <code>Documents</code>.</p>
<h2>La fin du nom : l’extension</h2>
<p>Les lettres après le dernier point s’appellent l’<b>extension</b>. Elle indique le type de contenu :</p>
<table><tr><th>Extension</th><th>Contenu</th></tr>
<tr><td><code>.txt</code></td><td>du texte simple, sans mise en forme</td></tr>
<tr><td><code>.jpg</code>, <code>.png</code></td><td>une image</td></tr>
<tr><td><code>.pdf</code></td><td>un document prêt à lire ou à imprimer</td></tr>
<tr><td><code>.zip</code></td><td>plusieurs fichiers regroupés et réduits en un seul</td></tr></table>
<p>Windows cache souvent l’extension : tu vois <code>plage</code> alors que le nom complet est <code>plage.jpg</code>.</p>`,
  pieges: String.raw`<ul><li><b>Changer l’extension ne transforme pas le fichier.</b> Renommer <code>photo.jpg</code> en <code>photo.pdf</code> n’en fait pas un PDF : c’est comme changer l’étiquette d’un pot de confiture.</li>
<li><b>Un fichier ZIP n’est pas un dossier.</b> Il faut l’extraire avant d’utiliser ce qu’il contient. C’est d’ailleurs le cas de ces cours.</li></ul>`,
  questions: [
    { id: 'contenu', q: 'Que peut contenir un dossier ?', choix: ['Seulement des fichiers', 'Des fichiers et d’autres dossiers', 'Seulement des images'], bonne: 1, explication: 'Un dossier range des fichiers, mais aussi d’autres dossiers, comme un tiroir contient des pochettes.' },
    { id: 'extension', q: 'Dans <code>notes.txt</code>, quelle est l’extension ?', choix: ['<code>notes</code>', '<code>.txt</code>', '<code>notes.txt</code>'], bonne: 1, explication: 'L’extension est la partie après le dernier point. Elle indique ici du texte simple.' },
    { id: 'renommer', q: 'Renommer <code>image.png</code> en <code>image.pdf</code> la transforme en document PDF.', vf: false, explication: 'Seul le nom change. Le contenu reste une image, et le lecteur de PDF ne saura pas l’ouvrir.' }
  ],
  ateliers: [],
  retenir: ['Un fichier garde un contenu ; un dossier range des fichiers et d’autres dossiers.', 'L’extension, après le dernier point, indique le type de fichier.', 'Changer le nom ne change pas le contenu.']
});
