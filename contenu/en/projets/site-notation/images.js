COURS.registre.chapitre({
  id: 'images', projet: 'site-notation', titre: 'Covers and screenshots',
  resume: 'You’ll be able to mix images from a service with files sent by people.',
  notions: ['recevoir-fichiers', 'cache', 'accessibilite', 'validation'],
  exemples: {
    'recevoir-fichiers': { section: 'recognizing-a-real-image', texte: 'a format found in the content, never in the name.' },
    'cache': { section: 'two-origins', texte: 'images requested only once from the catalog.' },
    'accessibilite': { section: 'looking-without-a-mouse', texte: 'a gallery that responds to the arrow keys.' },
    'validation': { section: 'a-video-a-single-site', texte: 'a link rebuilt rather than copied.' }
  },
  html: String.raw`
<h2>Two origins</h2>
<table><tr><th>Origin</th><th>What the site keeps</th></tr>
<tr><td>the game catalog</td><td>the image’s number, requested only once</td></tr>
<tr><td>a reviewer</td><td>the file itself, under a random name</td></tr></table>
<p>The rest of the site doesn’t need to know the difference. A single type describes both cases, and a function checks that each image has one of these shapes.</p>
<h2>Recognizing a real image</h2>
<p>A file that is sent goes through four checks: its size, the format read in its first bytes, a new name, then the right to see it. Only three formats are accepted: JPEG, PNG and WebP.</p>
<p>The files are stored next to the database. That way, they are backed up with it: a database restored without its images would be half empty.</p>
<h2>An image that isn’t public yet</h2>
<p>A reviewer prepares a review with ten screenshots. If someone guesses an image’s address, should they see it? No. The route that serves the images checks that the matching game or article is <b>published</b>. Protecting the page without protecting its images would be a half-closed door.</p>
<h2>A video, a single site</h2>
<p>A review can have a video. The site only accepts YouTube. It doesn’t display the address it receives: it extracts the identifier, then <b>rebuilds</b> a clean address.</p>
<p>Even with a strange link, the result can only be a YouTube video, or nothing. Rebuilding is often safer than cleaning.</p>
<h2>Looking without a mouse</h2>
<p>The gallery opens on click. The arrow keys move from one image to the next, Escape closes it, and on a phone you swipe with a finger.</p>`,
  ateliers: [
    { id: 'exercice-video', type: 'javascript', titre: 'Rebuild an address', consigne: '<p>Complete <code>videoAddress</code>: it extracts the <b>11-character</b> identifier placed after <code>v=</code>, then returns <code>https://www.youtube.com/watch?v=</code> followed by that identifier. Without an identifier, it returns <code>null</code>.</p>', indice: '<code>return m ? "https://www.youtube.com/watch?v=" + m[1] : null;</code>', depart: 'function videoAddress(link) {\n  const m = link.match(/^https:\\/\\/www\\.youtube\\.com\\/watch\\?.*v=([A-Za-z0-9_-]{11})/);\n  return link;\n}\n\nconsole.log(videoAddress("https://www.youtube.com/watch?v=abcdefghijk&tracking=123"));', solution: 'function videoAddress(link) {\n  const m = link.match(/^https:\\/\\/www\\.youtube\\.com\\/watch\\?.*v=([A-Za-z0-9_-]{11})/);\n  return m ? "https://www.youtube.com/watch?v=" + m[1] : null;\n}\n\nconsole.log(videoAddress("https://www.youtube.com/watch?v=abcdefghijk&tracking=123"));', attendu: { tests: [{ expression: 'videoAddress("https://www.youtube.com/watch?v=abcdefghijk&tracking=123")', vaut: 'https://www.youtube.com/watch?v=abcdefghijk', message: 'The address should be rebuilt, without what follows.' }, { expression: 'videoAddress("https://other-site.example/watch?v=abcdefghijk")', vaut: null, message: 'Another site must be refused.' }] } }
  ],
  questions: [
    { id: 'deux', q: 'How does the site recognize a PNG?', choix: ['By its name', 'By its first bytes', 'By its size'], bonne: 1, explication: 'A name can be changed in a second.' },
    { id: 'nom', q: 'Why check that the game is published before sending an image?', choix: ['To avoid showing work in progress', 'To go faster', 'To count the images'], bonne: 0, explication: 'An image’s address can be guessed or shared.' },
    { id: 'video', q: 'What does the site do with a YouTube link?', choix: ['It displays it as is', 'It translates it', 'It extracts the identifier and rebuilds the address'], bonne: 2, explication: 'Nothing unexpected can get through then.' }
  ]
});
